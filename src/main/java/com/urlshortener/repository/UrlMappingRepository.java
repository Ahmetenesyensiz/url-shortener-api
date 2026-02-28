package com.urlshortener.repository;

import com.urlshortener.entity.UrlMapping;
import com.urlshortener.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UrlMappingRepository extends JpaRepository<UrlMapping, Long> {
    Optional<UrlMapping> findByShortCode(String shortCode);
    List<UrlMapping> findByUser(User user);
    boolean existsByShortCode(String shortCode);
}
