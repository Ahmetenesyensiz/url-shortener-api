package com.urlshortener.service;

import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.dto.UrlResponse;
import com.urlshortener.entity.ClickAnalytics;
import com.urlshortener.entity.UrlMapping;
import com.urlshortener.entity.User;
import com.urlshortener.exception.DuplicateResourceException;
import com.urlshortener.exception.ResourceNotFoundException;
import com.urlshortener.repository.ClickAnalyticsRepository;
import com.urlshortener.repository.UrlMappingRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class UrlService {

    private final UrlMappingRepository urlMappingRepository;
    private final ClickAnalyticsRepository clickAnalyticsRepository;

    @Value("${app.base-url:http://localhost:8080}")
    private String baseUrl;

    private static final String CHARACTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    private static final int SHORT_CODE_LENGTH = 7;
    private static final SecureRandom random = new SecureRandom();

    @Transactional
    public UrlResponse createShortUrl(CreateUrlRequest request, User user) {
        log.info("Creating short URL for user: {}", user.getUsername());

        String shortCode = request.getCustomShortCode() != null 
                ? request.getCustomShortCode() 
                : generateShortCode();

        if (urlMappingRepository.existsByShortCode(shortCode)) {
            throw new DuplicateResourceException("Short code already exists");
        }

        UrlMapping urlMapping = UrlMapping.builder()
                .originalUrl(request.getOriginalUrl())
                .shortCode(shortCode)
                .user(user)
                .expiresAt(request.getExpiresAt())
                .build();

        urlMappingRepository.save(urlMapping);
        log.info("Short URL created: {}", shortCode);

        return mapToResponse(urlMapping);
    }

    @Transactional
    public String redirectToOriginalUrl(String shortCode, HttpServletRequest request) {
        log.info("Redirecting short code: {}", shortCode);

        UrlMapping urlMapping = urlMappingRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new ResourceNotFoundException("Short URL not found"));

        if (!urlMapping.getActive()) {
            throw new ResourceNotFoundException("Short URL is inactive");
        }

        if (urlMapping.getExpiresAt() != null && urlMapping.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new ResourceNotFoundException("Short URL has expired");
        }

        urlMapping.setClickCount(urlMapping.getClickCount() + 1);
        urlMappingRepository.save(urlMapping);

        ClickAnalytics analytics = ClickAnalytics.builder()
                .urlMapping(urlMapping)
                .ipAddress(getClientIp(request))
                .userAgent(request.getHeader("User-Agent"))
                .referer(request.getHeader("Referer"))
                .build();
        clickAnalyticsRepository.save(analytics);

        log.info("Redirected to: {}", urlMapping.getOriginalUrl());
        return urlMapping.getOriginalUrl();
    }

    public List<UrlResponse> getUserUrls(User user) {
        log.info("Fetching URLs for user: {}", user.getUsername());
        return urlMappingRepository.findByUser(user).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public UrlResponse getUrlDetails(Long id, User user) {
        log.info("Fetching URL details for id: {}", id);
        UrlMapping urlMapping = urlMappingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("URL not found"));

        if (!urlMapping.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("URL not found");
        }

        return mapToResponse(urlMapping);
    }

    @Transactional
    public void deleteUrl(Long id, User user) {
        log.info("Deleting URL with id: {}", id);
        UrlMapping urlMapping = urlMappingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("URL not found"));

        if (!urlMapping.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("URL not found");
        }

        urlMappingRepository.delete(urlMapping);
        log.info("URL deleted successfully");
    }

    private String generateShortCode() {
        StringBuilder shortCode = new StringBuilder(SHORT_CODE_LENGTH);
        for (int i = 0; i < SHORT_CODE_LENGTH; i++) {
            shortCode.append(CHARACTERS.charAt(random.nextInt(CHARACTERS.length())));
        }
        return shortCode.toString();
    }

    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty()) {
            ip = request.getRemoteAddr();
        }
        return ip;
    }

    private UrlResponse mapToResponse(UrlMapping urlMapping) {
        return UrlResponse.builder()
                .id(urlMapping.getId())
                .originalUrl(urlMapping.getOriginalUrl())
                .shortCode(urlMapping.getShortCode())
                .shortUrl(baseUrl + "/" + urlMapping.getShortCode())
                .clickCount(urlMapping.getClickCount())
                .expiresAt(urlMapping.getExpiresAt())
                .createdAt(urlMapping.getCreatedAt())
                .active(urlMapping.getActive())
                .build();
    }
}
