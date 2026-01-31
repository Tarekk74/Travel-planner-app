package com.travelplanner.controller;


import com.travelplanner.dto.DestinationResponse;
import com.travelplanner.service.AdminDestinationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

// controller for the admin to fetch from external API & approve the destinations
@RestController
@RequestMapping("/api/admin/destinations")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminDestinationController {

    private final AdminDestinationService adminDestinationService;

    @GetMapping("/suggestions")
    public ResponseEntity<List<DestinationResponse>> getSuggestions() {
        return ResponseEntity.ok(
                adminDestinationService.fetchDestinationSuggestions()
        );
    }
}

