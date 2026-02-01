package com.travelplanner.repository;

import com.travelplanner.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WishlistRepository extends JpaRepository<WishlistItem, Long> {

    boolean existsByUserIdAndDestinationId(Long userId, Long destinationId);

    List<WishlistItem> findByUserId(Long userId);


    Optional<WishlistItem> findByUserIdAndDestinationId(Long userId, Long destinationId);


    @Modifying
    @Query("DELETE FROM WishlistItem w WHERE w.user.id = :userId AND w.destination.id = :destinationId")
    void deleteByUserIdAndDestinationId(@Param("userId") Long userId, @Param("destinationId") Long destinationId);


    long countByUserId(Long userId);
}