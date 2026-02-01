package com.travelplanner.service;

import com.travelplanner.dto.WishlistResponse;
import com.travelplanner.entity.Destination;
import com.travelplanner.entity.User;
import com.travelplanner.entity.WishlistItem;
import com.travelplanner.exception.ResourceAlreadyExistsException;
import com.travelplanner.exception.ResourceNotFoundException;
import com.travelplanner.repository.DestinationRepository;
import com.travelplanner.repository.UserRepository;
import com.travelplanner.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;


    public List<WishlistResponse> getWishlist(Long userId) {
        return wishlistRepository.findByUserId(userId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public boolean isInWishlist(Long userId, Long destinationId) {
        return wishlistRepository.existsByUserIdAndDestinationId(userId, destinationId);
    }



    @Transactional
    public WishlistResponse addToWishlist(Long userId, Long destinationId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));

        Destination destination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination not found: " + destinationId));

        if (wishlistRepository.existsByUserIdAndDestinationId(userId, destinationId)) {
            throw new ResourceAlreadyExistsException(
                    "Destination already in wishlist: " + destination.getName()
            );
        }

        WishlistItem item = WishlistItem.builder()
                .user(user)
                .destination(destination)
                .build();

        WishlistItem saved = wishlistRepository.save(item);
        log.info("Added destination {} to wishlist for user {}", destinationId, userId);

        return toResponse(saved);
    }



    @Transactional
    public void removeFromWishlist(Long userId, Long destinationId) {

        if (!wishlistRepository.existsByUserIdAndDestinationId(userId, destinationId)) {
            throw new ResourceNotFoundException(
                    "Destination not in wishlist: " + destinationId
            );
        }

        wishlistRepository.deleteByUserIdAndDestinationId(userId, destinationId);
        log.info("Removed destination {} from wishlist for user {}", destinationId, userId);
    }


    private WishlistResponse toResponse(WishlistItem item) {
        return WishlistResponse.builder()
                .id(item.getId())
                .destinationId(item.getDestination().getId())
                .destinationName(item.getDestination().getName())
                .country(item.getDestination().getCountry())
                .city(item.getDestination().getCity())
                .imageUrl(item.getDestination().getProfileImageUrl())
                .addedAt(item.getCreatedAt())
                .build();
    }
}