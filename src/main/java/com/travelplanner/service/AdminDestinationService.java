package com.travelplanner.service;

import com.travelplanner.dto.DestinationResponse;
import com.travelplanner.dto.external.RestCountryResponse;
import com.travelplanner.repository.DestinationRepository;
import com.travelplanner.client.RestCountriesClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminDestinationService {

    private final RestCountriesClient restCountriesClient;
    private final DestinationRepository destinationRepository;

    public List<DestinationResponse> fetchDestinationSuggestions() {

        List<RestCountryResponse> countries =
                restCountriesClient.getAllCountries();

        return countries.stream()
                .map(this::mapToDestinationResponse)
                .toList();
    }

    private DestinationResponse mapToDestinationResponse(RestCountryResponse country) {
        return DestinationResponse.builder()
                .country(country.getName().getCommon())
                .capital(country.getCapital() != null ? country.getCapital().get(0) : null)
                .region(country.getRegion())
                .population(country.getPopulation())
                .profileImageUrl(country.getFlags().getPng())
                .build();
    }
}
