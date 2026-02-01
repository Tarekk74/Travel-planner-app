package com.travelplanner.service;

import com.travelplanner.dto.DestinationRequest;
import com.travelplanner.dto.DestinationResponse;
import com.travelplanner.entity.Destination;
import com.travelplanner.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Currency;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class DestinationService {

    private final DestinationRepository destinationRepository;

    // ================= PUBLIC =================

    @Transactional(readOnly = true)
    public Page<DestinationResponse> findDestinations(
            String country,
            Destination.Category category,
            String keyword,
            Pageable pageable
    ) {
        return destinationRepository
                .search(country, category, keyword, pageable)
                .map(this::mapToResponse);
    }

    @Transactional(readOnly = true)
    public DestinationResponse getDestinationById(Long id) {
        Destination destination = destinationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Destination not found"));
        return mapToResponse(destination);
    }

    @Transactional(readOnly = true)
    public List<DestinationResponse> getTopRatedDestinations(int limit) {
        return destinationRepository
                .findTopByApprovedTrueOrderByRatingDesc(PageRequest.of(0, limit))
                .stream()
                .map(this::mapToResponse)
                .toList();
    }
    public Page<Destination> getApprovedDestinations(Pageable pageable) {
        return destinationRepository.findByApprovedTrue(pageable);
    }

    // ================= ADMIN =================

    public DestinationResponse createDestination(DestinationRequest request) {
        Destination destination = mapToEntity(request);
        destination.setApproved(true); // admin يراجعها
        destination.setRating(0.0);

        return mapToResponse(destinationRepository.save(destination));
    }

    public DestinationResponse updateDestination(Long id, DestinationRequest request) {
        Destination destination = destinationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Destination not found"));

        updateEntity(destination, request);
        return mapToResponse(destinationRepository.save(destination));
    }

    public void deleteDestination(Long id) {
        if (!destinationRepository.existsById(id)) {
            throw new RuntimeException("Destination not found");
        }
        destinationRepository.deleteById(id);
    }

    // ================= MAPPERS =================

    private Destination mapToEntity(DestinationRequest request) {
        Destination destination = new Destination();
        updateEntity(destination, request);
        return destination;
    }

    private void updateEntity(Destination destination, DestinationRequest request) {

        destination.setName(request.getName());
        destination.setDescription(request.getDescription());
        destination.setCountry(request.getCountry());
        destination.setCapital(request.getCapital());
        destination.setCity(request.getCity());
        destination.setRegion(request.getRegion());
        destination.setPopulation(request.getPopulation());
        destination.setCategory(request.getCategory());
        destination.setCurrency(request.getCurrency());
        destination.setProfileImageUrl(request.getFlagUrl());
    }


    private DestinationResponse mapToResponse(Destination destination) {
        return DestinationResponse.builder()
                .country(destination.getCountry())
                .capital(destination.getCapital())
                .city(destination.getCity())
                .region(destination.getRegion())
                .population(destination.getPopulation())
                .currency(
                        destination.getCurrency() != null
                                ? Currency.getInstance(destination.getCurrency())
                                : null
                )
                .category(destination.getCategory())
                .profileImageUrl(destination.getProfileImageUrl())
                .build();
    }

}

