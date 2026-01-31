package com.travelplanner.dto;

import com.travelplanner.entity.Destination;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DestinationRequest {

    @NotBlank
    private String name;

    private String description;

    private String country;

    private String capital;

    private String city;

    private String region;

    @NotNull
    private Long population;

    private String currency;

    private String flagUrl;

    private Destination.Category category;

    private Double rating;
}
