package com.petmarketplace.service;

import com.petmarketplace.dto.UserDto;
import com.petmarketplace.dto.RegisterRequest;
import com.petmarketplace.entity.User;

import java.util.List;

public interface UserService {

    UserDto registerUser(RegisterRequest request);

    UserDto getUserById(Long id);

    UserDto getUserByEmail(String email);

    List<UserDto> getAllUsers();

    List<UserDto> getUsersByRole(String role);

    UserDto updateUser(Long id, UserDto userDto);

    UserDto updateUserByEmail(String email, UserDto userDto);

    UserDto updateUserRole(Long id, String role);

    void deleteUser(Long id);

    void enableUser(Long id);

    void disableUser(Long id);

    void updateLastLogin(String email);

    boolean existsByEmail(String email);
}
