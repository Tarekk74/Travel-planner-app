package com.travelplanner.controller;

import com.travelplanner.dto.WishlistResponse;
import com.travelplanner.entity.User;
import com.travelplanner.exception.ResourceNotFoundException;
import com.travelplanner.repository.UserRepository;
import com.travelplanner.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<WishlistResponse>> getWishlist(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        Long userId = extractUserId(userDetails);
        return ResponseEntity.ok(wishlistService.getWishlist(userId));
    }

    @GetMapping("/check/{destinationId}")
    public ResponseEntity<Map<String, Boolean>> checkWishlist(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long destinationId
    ) {
        Long userId = extractUserId(userDetails);
        boolean exists = wishlistService.isInWishlist(userId, destinationId);
        return ResponseEntity.ok(Map.of("inWishlist", exists));
    }

    @PostMapping("/{destinationId}")
    public ResponseEntity<WishlistResponse> addToWishlist(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long destinationId
    ) {
        Long userId = extractUserId(userDetails);
        WishlistResponse response = wishlistService.addToWishlist(userId, destinationId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/{destinationId}")
    public ResponseEntity<Void> removeFromWishlist(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long destinationId
    ) {
        Long userId = extractUserId(userDetails);
        wishlistService.removeFromWishlist(userId, destinationId);
        return ResponseEntity.noContent().build();
    }

    private Long extractUserId(UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
        return user.getId();
    }
}