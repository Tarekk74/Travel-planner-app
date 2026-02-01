package com.travelplanner.dto;

import com.travelplanner.entity.Destination;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DestinationRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Description is required")
    @Size(min = 20, message = "Description must be at least 20 characters")
    private String description;

    @NotBlank(message = "Country is required")
    private String country;

    private String capital;

    private String city;

    private String region;

    private Long population;

    @NotNull(message = "Category is required")
    private Destination.Category category;

    private String currency;

    private String flagUrl;
}