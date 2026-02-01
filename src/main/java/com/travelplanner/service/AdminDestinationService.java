package com.travelplanner.service;

import com.travelplanner.client.RestCountriesClient;
import com.travelplanner.dto.DestinationResponse;
import com.travelplanner.dto.external.RestCountryResponse;
import com.travelplanner.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
@Slf4j  // ← للـ logging
public class AdminDestinationService {

    private final RestCountriesClient restCountriesClient;
    private final DestinationRepository destinationRepository;

    public List<DestinationResponse> fetchDestinationSuggestions() {
        try {
            log.info("📡 Fetching countries from REST Countries API...");

            List<RestCountryResponse> countries = restCountriesClient.getAllCountries();

            log.info(" Successfully fetched {} countries", countries.size());

            return countries.stream()
                    .map(this::mapToDestinationResponse)
                    .toList();

        } catch (Exception e) {
            log.error(" Failed to fetch countries from REST Countries API", e);
            throw new RuntimeException("Unable to fetch destination suggestions. Please try again later.", e);
        }
    }

    private DestinationResponse mapToDestinationResponse(RestCountryResponse country) {
        String currencyCode = null;
        if (country.getCurrencies() != null && !country.getCurrencies().isEmpty()) {
            currencyCode = country.getCurrencies().keySet().iterator().next();
        }

        return DestinationResponse.builder()
                .country(country.getName().getCommon())
                .capital(country.getCapital() != null && !country.getCapital().isEmpty()
                        ? country.getCapital().get(0)
                        : null)
                .region(country.getRegion())
                .population(country.getPopulation())
                .currency(currencyCode != null ? java.util.Currency.getInstance(currencyCode) : null)
                .profileImageUrl(country.getFlags().getPng())
                .build();
    }
}