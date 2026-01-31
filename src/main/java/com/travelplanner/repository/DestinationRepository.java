package com.travelplanner.repository;

import com.travelplanner.entity.Destination;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface DestinationRepository
        extends JpaRepository<Destination, Long>,
        JpaSpecificationExecutor<Destination> {


    Page<Destination> findByApprovedTrue(Pageable pageable);


    Page<Destination> findByApprovedTrueOrderByRatingDesc(Pageable pageable);

    Page<Destination> findTopByApprovedTrueOrderByRatingDesc(Pageable pageable);




    @Query("""
    SELECT d FROM Destination d
    WHERE d.approved = true
      AND (:country IS NULL OR d.country LIKE %:country%)
      AND (:category IS NULL OR d.category = :category)
      AND (
            :keyword IS NULL
            OR d.name LIKE %:keyword%
            OR d.city LIKE %:keyword%
            OR d.description LIKE %:keyword%
          )
    """)
    Page<Destination> search(
            @Param("country") String country,
            @Param("category") Destination.Category category,
            @Param("keyword") String keyword,
            Pageable pageable
    );
    }
