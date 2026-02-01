package com.travelplanner.controller;

import com.travelplanner.dto.DestinationRequest;
import com.travelplanner.dto.DestinationResponse;
import com.travelplanner.service.DestinationService;
import com.travelplanner.entity.Destination;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class DestinationController {

    private final DestinationService destinationService;

    // ================= PUBLIC =================
    @GetMapping
    public Page<Destination> getApprovedDestinations(Pageable pageable) {
        return destinationService.getApprovedDestinations(pageable);
    }

    @GetMapping("/destinations")
    public ResponseEntity<Page<DestinationResponse>> getDestinations(
            @RequestParam(required = false) String country,
            @RequestParam(required = false) Destination.Category category,
            @RequestParam(required = false) String keyword,
            Pageable pageable
    ) {
        return ResponseEntity.ok(
                destinationService.findDestinations(country, category, keyword, pageable)
        );
    }

    @GetMapping("/destinations/{id}")
    public ResponseEntity<DestinationResponse> getDestinationById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(destinationService.getDestinationById(id));
    }

    @GetMapping("/destinations/top-rated")
    public ResponseEntity<List<DestinationResponse>> getTopRatedDestinations(
            @RequestParam(defaultValue = "10") int limit
    ) {
        return ResponseEntity.ok(
                destinationService.getTopRatedDestinations(limit)
        );
    }

    // ================= ADMIN =================

    @PostMapping("/admin/destinations")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<DestinationResponse> createDestination(
            @Valid @RequestBody DestinationRequest request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(destinationService.createDestination(request));
    }

    @PutMapping("/admin/destinations/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<DestinationResponse> updateDestination(
            @PathVariable Long id,
            @Valid @RequestBody DestinationRequest request
    ) {
        return ResponseEntity.ok(
                destinationService.updateDestination(id, request)
        );
    }

    @DeleteMapping("/admin/destinations/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteDestination(
            @PathVariable Long id
    ) {
        destinationService.deleteDestination(id);
        return ResponseEntity.noContent().build();
    }
}


