package com.petmarketplace.service.impl;

import com.petmarketplace.dto.AuthResponse;
import com.petmarketplace.dto.LoginRequest;
import com.petmarketplace.dto.RegisterRequest;
import com.petmarketplace.dto.UserDto;
import com.petmarketplace.entity.User;
import com.petmarketplace.security.JwtTokenProvider;
import com.petmarketplace.service.AuthService;
import com.petmarketplace.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final UserService userService;

    @Override
    public AuthResponse login(LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = tokenProvider.generateToken(authentication);

            // Update last login
            userService.updateLastLogin(request.getEmail());

            // Get user details from database using email
            UserDto userDto = userService.getUserByEmail(request.getEmail());

            log.info("User logged in successfully: {}", request.getEmail());

            return AuthResponse.builder()
                    .token(jwt)
                    .id(userDto.getId())
                    .name(userDto.getName())
                    .email(userDto.getEmail())
                    .role(userDto.getRole())
                    .lastLogin(LocalDateTime.now())
                    .build();

        } catch (Exception e) {
            log.error("Login failed for user: {}", request.getEmail(), e);
            throw new RuntimeException("Invalid email or password");
        }
    }

    @Override
    public UserDto register(RegisterRequest request) {
        try {
            UserDto userDto = userService.registerUser(request);
            log.info("User registered successfully: {}", request.getEmail());
            return userDto;
        } catch (Exception e) {
            log.error("Registration failed for user: {}", request.getEmail(), e);
            throw e;
        }
    }

    @Override
    public UserDto getCurrentUser(String email) {
        try {
            return userService.getUserByEmail(email);
        } catch (Exception e) {
            log.error("Failed to get current user: {}", email, e);
            throw new RuntimeException("Failed to get current user");
        }
    }

    @Override
    public void logout(String token) {
        // In a real application, you might want to blacklist the token
        // For now, we'll just log the logout
        log.info("User logged out with token: {}", token.substring(0, Math.min(token.length(), 20)) + "...");
    }
}
