package com.travelplanner.dto;
import com.travelplanner.entity.Destination;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DestinationResponse {

    private String name;
    private String description;
    private String country;
    private String capital;
    private String city;
    private String region;
    private Long population;
    private java.util.Currency currency;
    private Destination.Category category;
    private String profileImageUrl;

}
