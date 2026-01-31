package com.travelplanner.client;

import com.travelplanner.dto.external.RestCountryResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "restCountriesClient",
        url = "https://restcountries.com"
)
public interface RestCountriesClient {

    @GetMapping("/v3.1/all")
    List<RestCountryResponse> getAllCountries();

    @GetMapping("/v3.1/name/{name}")
    List<RestCountryResponse> getCountryByName(@PathVariable String name);
}

