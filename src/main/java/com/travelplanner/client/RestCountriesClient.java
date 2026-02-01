package com.travelplanner.client;

import com.travelplanner.dto.external.RestCountryResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class RestCountriesClient {

    private final RestTemplate restTemplate;

    private static final String REST_COUNTRIES_URL =
            "https://restcountries.com/v3.1/all?fields=name,capital,region,population,currencies,flags";

    public List<RestCountryResponse> getAllCountries() {
        try {
            log.info("📡 Attempting to fetch countries from REST Countries API...");

            ResponseEntity<List<RestCountryResponse>> response = restTemplate.exchange(
                    REST_COUNTRIES_URL,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<List<RestCountryResponse>>() {}
            );

            List<RestCountryResponse> countries = response.getBody();
            log.info("✅ Successfully fetched {} countries from API", countries != null ? countries.size() : 0);

            return countries;

        } catch (Exception e) {
            log.warn("⚠️ Failed to fetch from REST Countries API. Using mock data instead.", e);
            return getMockCountries();
        }
    }

    /**
     * Mock data للتطوير والتجربة
     */
    private List<RestCountryResponse> getMockCountries() {
        log.info("📦 Using mock country data (50 popular destinations)");

        List<RestCountryResponse> mockCountries = new ArrayList<>();

        // Popular tourist destinations
        mockCountries.add(createMockCountry("Egypt", "Cairo", "Africa", 102334404L, "EGP", "https://flagcdn.com/w320/eg.png"));
        mockCountries.add(createMockCountry("France", "Paris", "Europe", 67391582L, "EUR", "https://flagcdn.com/w320/fr.png"));
        mockCountries.add(createMockCountry("Italy", "Rome", "Europe", 59554023L, "EUR", "https://flagcdn.com/w320/it.png"));
        mockCountries.add(createMockCountry("Spain", "Madrid", "Europe", 47351567L, "EUR", "https://flagcdn.com/w320/es.png"));
        mockCountries.add(createMockCountry("Greece", "Athens", "Europe", 10715549L, "EUR", "https://flagcdn.com/w320/gr.png"));

        mockCountries.add(createMockCountry("Turkey", "Ankara", "Asia", 84339067L, "TRY", "https://flagcdn.com/w320/tr.png"));
        mockCountries.add(createMockCountry("Thailand", "Bangkok", "Asia", 69799978L, "THB", "https://flagcdn.com/w320/th.png"));
        mockCountries.add(createMockCountry("Japan", "Tokyo", "Asia", 125836021L, "JPY", "https://flagcdn.com/w320/jp.png"));
        mockCountries.add(createMockCountry("United Arab Emirates", "Abu Dhabi", "Asia", 9890400L, "AED", "https://flagcdn.com/w320/ae.png"));
        mockCountries.add(createMockCountry("Singapore", "Singapore", "Asia", 5685807L, "SGD", "https://flagcdn.com/w320/sg.png"));

        mockCountries.add(createMockCountry("United States", "Washington, D.C.", "Americas", 329484123L, "USD", "https://flagcdn.com/w320/us.png"));
        mockCountries.add(createMockCountry("Mexico", "Mexico City", "Americas", 128932753L, "MXN", "https://flagcdn.com/w320/mx.png"));
        mockCountries.add(createMockCountry("Brazil", "Brasília", "Americas", 212559409L, "BRL", "https://flagcdn.com/w320/br.png"));
        mockCountries.add(createMockCountry("Canada", "Ottawa", "Americas", 38005238L, "CAD", "https://flagcdn.com/w320/ca.png"));
        mockCountries.add(createMockCountry("Argentina", "Buenos Aires", "Americas", 45376763L, "ARS", "https://flagcdn.com/w320/ar.png"));

        mockCountries.add(createMockCountry("United Kingdom", "London", "Europe", 67215293L, "GBP", "https://flagcdn.com/w320/gb.png"));
        mockCountries.add(createMockCountry("Germany", "Berlin", "Europe", 83240525L, "EUR", "https://flagcdn.com/w320/de.png"));
        mockCountries.add(createMockCountry("Netherlands", "Amsterdam", "Europe", 17441139L, "EUR", "https://flagcdn.com/w320/nl.png"));
        mockCountries.add(createMockCountry("Switzerland", "Bern", "Europe", 8636896L, "CHF", "https://flagcdn.com/w320/ch.png"));
        mockCountries.add(createMockCountry("Austria", "Vienna", "Europe", 8917205L, "EUR", "https://flagcdn.com/w320/at.png"));

        mockCountries.add(createMockCountry("Australia", "Canberra", "Oceania", 25687041L, "AUD", "https://flagcdn.com/w320/au.png"));
        mockCountries.add(createMockCountry("New Zealand", "Wellington", "Oceania", 5084300L, "NZD", "https://flagcdn.com/w320/nz.png"));

        mockCountries.add(createMockCountry("South Africa", "Pretoria", "Africa", 59308690L, "ZAR", "https://flagcdn.com/w320/za.png"));
        mockCountries.add(createMockCountry("Morocco", "Rabat", "Africa", 36910558L, "MAD", "https://flagcdn.com/w320/ma.png"));
        mockCountries.add(createMockCountry("Kenya", "Nairobi", "Africa", 53771300L, "KES", "https://flagcdn.com/w320/ke.png"));

        mockCountries.add(createMockCountry("China", "Beijing", "Asia", 1402112000L, "CNY", "https://flagcdn.com/w320/cn.png"));
        mockCountries.add(createMockCountry("India", "New Delhi", "Asia", 1380004385L, "INR", "https://flagcdn.com/w320/in.png"));
        mockCountries.add(createMockCountry("Indonesia", "Jakarta", "Asia", 273523621L, "IDR", "https://flagcdn.com/w320/id.png"));
        mockCountries.add(createMockCountry("Malaysia", "Kuala Lumpur", "Asia", 32365998L, "MYR", "https://flagcdn.com/w320/my.png"));
        mockCountries.add(createMockCountry("Vietnam", "Hanoi", "Asia", 97338583L, "VND", "https://flagcdn.com/w320/vn.png"));

        mockCountries.add(createMockCountry("Portugal", "Lisbon", "Europe", 10305564L, "EUR", "https://flagcdn.com/w320/pt.png"));
        mockCountries.add(createMockCountry("Croatia", "Zagreb", "Europe", 4047200L, "EUR", "https://flagcdn.com/w320/hr.png"));
        mockCountries.add(createMockCountry("Poland", "Warsaw", "Europe", 37950802L, "PLN", "https://flagcdn.com/w320/pl.png"));
        mockCountries.add(createMockCountry("Czech Republic", "Prague", "Europe", 10698896L, "CZK", "https://flagcdn.com/w320/cz.png"));
        mockCountries.add(createMockCountry("Hungary", "Budapest", "Europe", 9749763L, "HUF", "https://flagcdn.com/w320/hu.png"));

        mockCountries.add(createMockCountry("South Korea", "Seoul", "Asia", 51780579L, "KRW", "https://flagcdn.com/w320/kr.png"));
        mockCountries.add(createMockCountry("Philippines", "Manila", "Asia", 109581085L, "PHP", "https://flagcdn.com/w320/ph.png"));
        mockCountries.add(createMockCountry("Saudi Arabia", "Riyadh", "Asia", 34813867L, "SAR", "https://flagcdn.com/w320/sa.png"));
        mockCountries.add(createMockCountry("Jordan", "Amman", "Asia", 10203140L, "JOD", "https://flagcdn.com/w320/jo.png"));
        mockCountries.add(createMockCountry("Lebanon", "Beirut", "Asia", 6825442L, "LBP", "https://flagcdn.com/w320/lb.png"));

        mockCountries.add(createMockCountry("Ireland", "Dublin", "Europe", 4994724L, "EUR", "https://flagcdn.com/w320/ie.png"));
        mockCountries.add(createMockCountry("Belgium", "Brussels", "Europe", 11555997L, "EUR", "https://flagcdn.com/w320/be.png"));
        mockCountries.add(createMockCountry("Denmark", "Copenhagen", "Europe", 5831404L, "DKK", "https://flagcdn.com/w320/dk.png"));
        mockCountries.add(createMockCountry("Sweden", "Stockholm", "Europe", 10353442L, "SEK", "https://flagcdn.com/w320/se.png"));
        mockCountries.add(createMockCountry("Norway", "Oslo", "Europe", 5379475L, "NOK", "https://flagcdn.com/w320/no.png"));

        mockCountries.add(createMockCountry("Iceland", "Reykjavik", "Europe", 366425L, "ISK", "https://flagcdn.com/w320/is.png"));
        mockCountries.add(createMockCountry("Malta", "Valletta", "Europe", 525285L, "EUR", "https://flagcdn.com/w320/mt.png"));
        mockCountries.add(createMockCountry("Cyprus", "Nicosia", "Europe", 1207361L, "EUR", "https://flagcdn.com/w320/cy.png"));
        mockCountries.add(createMockCountry("Maldives", "Malé", "Asia", 540542L, "MVR", "https://flagcdn.com/w320/mv.png"));
        mockCountries.add(createMockCountry("Seychelles", "Victoria", "Africa", 98462L, "SCR", "https://flagcdn.com/w320/sc.png"));

        log.info("✅ Created {} mock countries", mockCountries.size());
        return mockCountries;
    }

    private RestCountryResponse createMockCountry(String name, String capital, String region,
                                                  Long population, String currencyCode, String flagUrl) {
        RestCountryResponse country = new RestCountryResponse();

        // Name
        RestCountryResponse.Name countryName = new RestCountryResponse.Name();
        countryName.setCommon(name);
        country.setName(countryName);

        // Capital
        List<String> capitals = new ArrayList<>();
        capitals.add(capital);
        country.setCapital(capitals);

        // Region
        country.setRegion(region);

        // Population
        country.setPopulation(population);

        // Currencies
        Map<String, RestCountryResponse.Currency> currencies = new HashMap<>();
        RestCountryResponse.Currency currency = new RestCountryResponse.Currency();
        currency.setName(currencyCode);
        currency.setSymbol(currencyCode);
        currencies.put(currencyCode, currency);
        country.setCurrencies(currencies);

        // Flags
        RestCountryResponse.Flags flags = new RestCountryResponse.Flags();
        flags.setPng(flagUrl);
        flags.setSvg(flagUrl.replace(".png", ".svg"));
        country.setFlags(flags);

        return country;
    }
}