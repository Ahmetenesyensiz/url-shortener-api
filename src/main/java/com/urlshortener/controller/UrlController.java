package com.urlshortener.controller;

import com.urlshortener.dto.CreateUrlRequest;
import com.urlshortener.dto.UrlResponse;
import com.urlshortener.entity.User;
import com.urlshortener.service.UrlService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.view.RedirectView;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Slf4j
public class UrlController {

    private final UrlService urlService;

    @PostMapping("/api/urls")
    public ResponseEntity<UrlResponse> createShortUrl(
            @Valid @RequestBody CreateUrlRequest request,
            @AuthenticationPrincipal User user) {
        log.info("Create short URL request received");
        UrlResponse response = urlService.createShortUrl(request, user);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/api/urls")
    public ResponseEntity<List<UrlResponse>> getUserUrls(@AuthenticationPrincipal User user) {
        log.info("Get user URLs request received");
        List<UrlResponse> urls = urlService.getUserUrls(user);
        return ResponseEntity.ok(urls);
    }

    @GetMapping("/api/urls/{id}")
    public ResponseEntity<UrlResponse> getUrlDetails(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        log.info("Get URL details request received for id: {}", id);
        UrlResponse response = urlService.getUrlDetails(id, user);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/api/urls/{id}")
    public ResponseEntity<Void> deleteUrl(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        log.info("Delete URL request received for id: {}", id);
        urlService.deleteUrl(id, user);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{shortCode}")
    public RedirectView redirect(@PathVariable String shortCode, HttpServletRequest request) {
        log.info("Redirect request received for short code: {}", shortCode);
        String originalUrl = urlService.redirectToOriginalUrl(shortCode, request);
        return new RedirectView(originalUrl);
    }
}
