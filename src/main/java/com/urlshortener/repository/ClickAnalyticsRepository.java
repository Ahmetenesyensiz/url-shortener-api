package com.urlshortener.repository;

import com.urlshortener.entity.ClickAnalytics;
import com.urlshortener.entity.UrlMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClickAnalyticsRepository extends JpaRepository<ClickAnalytics, Long> {
    List<ClickAnalytics> findByUrlMapping(UrlMapping urlMapping);
    Long countByUrlMapping(UrlMapping urlMapping);
}
