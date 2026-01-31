package com.travelplanner;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * MAIN APPLICATION CLASS
 *
 * @EnableFeignClients enables component scanning for Feign client interfaces
 * Spring will create proxy implementations at runtime
 */
@SpringBootApplication
@EnableJpaAuditing
@EnableFeignClients  // ← Enable OpenFeign client scanning
public class TravelPlannerApplication {
    public static void main(String[] args) {
        SpringApplication.run(TravelPlannerApplication.class, args);
    }
}