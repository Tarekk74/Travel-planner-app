package com.travelplanner.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "destinations")
@EntityListeners(AuditingEntityListener.class)
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "destination_name", nullable = false, unique = true)
    private String name;

    @Column(nullable = false,columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)

    private String country;
    private String capital;
    private String city;
    private String region;
    private Long population;

    @Column(length = 3)
    private String currency; // ISO code (USD, EUR, EGP)

    private String profileImageUrl;

    @Column(nullable = false)
    private boolean approved;

    @Column(nullable = false)
    private Double rating;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;

    public enum Category {
        BEACH,
        MOUNTAIN,
        CITY,
        ADVENTURE,
        CULTURAL
    }
}
