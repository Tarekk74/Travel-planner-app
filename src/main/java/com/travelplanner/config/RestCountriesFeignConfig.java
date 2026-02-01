package com.travelplanner.config;

import feign.Logger;
import feign.Request;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RestCountriesFeignConfig {

    @Bean
    public Logger.Level feignLoggerLevel() {
        return Logger.Level.FULL;
    }

    @Bean
    public Request.Options requestOptions() {
        // استخدم الـ constructor الصحيح (milliseconds)
        return new Request.Options(
                30000,  // Connect timeout: 30 seconds (in milliseconds)
                60000   // Read timeout: 60 seconds (in milliseconds)
        );
    }
}