package com.petmarketplace.service;

import com.petmarketplace.dto.AuthResponse;
import com.petmarketplace.dto.LoginRequest;
import com.petmarketplace.dto.RegisterRequest;
import com.petmarketplace.dto.UserDto;

public interface AuthService {

    AuthResponse login(LoginRequest request);

    UserDto register(RegisterRequest request);

    UserDto getCurrentUser(String email);

    void logout(String token);
}
