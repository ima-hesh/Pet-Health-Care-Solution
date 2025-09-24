package com.petmarketplace.service.impl;

import com.petmarketplace.dto.UserDto;
import com.petmarketplace.dto.RegisterRequest;
import com.petmarketplace.entity.Role;
import com.petmarketplace.entity.User;
import com.petmarketplace.repository.UserRepository;
import com.petmarketplace.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // This method is now moved to CustomUserDetailsService

    @Override
    public UserDto registerUser(RegisterRequest request) {
        final String email = request.getEmail().trim().toLowerCase();
        log.info("Starting user registration for email: {}", email);

        if (existsByEmail(email)) {
            log.error("Registration failed - Email already exists: {}", email);
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .name(request.getName())
                .email(email)
                .password(passwordEncoder.encode(request.getPassword())) // ✅ encode here
                .phone(request.getPhone())
                .address(request.getAddress())
                .role(Role.USER) // or Role.valueOf(request.getRole().toUpperCase())
                .enabled(true)
                .accountNonExpired(true)
                .accountNonLocked(true)
                .credentialsNonExpired(true)
                .build();

        // log WITHOUT ever mutating the entity password
        log.debug(
                "User object before save - Enabled: {}, AccountNonLocked: {}, AccountNonExpired: {}, CredentialsNonExpired: {}",
                user.isEnabled(), user.isAccountNonLocked(), user.isAccountNonExpired(),
                user.isCredentialsNonExpired());

        User savedUser = userRepository.save(user);

        log.info("User registered successfully - ID: {}, Email: {}, Enabled: {}, AccountNonLocked: {}",
                savedUser.getId(), savedUser.getEmail(), savedUser.isEnabled(), savedUser.isAccountNonLocked());

        return mapToDto(savedUser);
    }

    @Override
    public UserDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        return mapToDto(user);
    }

    @Override
    public UserDto getUserByEmail(String email) {
        String e = email.trim().toLowerCase();
        User user = userRepository.findByEmail(e)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + e));
        return mapToDto(user);
    }

    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<UserDto> getUsersByRole(String role) {
        return userRepository.findByRole(role).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public UserDto updateUser(Long id, UserDto userDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        user.setName(userDto.getName());
        user.setPhone(userDto.getPhone());
        user.setAddress(userDto.getAddress());
        user.setAvatar(userDto.getAvatar());

        // Update role if provided
        if (userDto.getRole() != null) {
            user.setRole(userDto.getRole());
        }

        User updatedUser = userRepository.save(user);
        log.info("User updated successfully: {}", updatedUser.getEmail());

        return mapToDto(updatedUser);
    }

    @Override
    public UserDto updateUserByEmail(String email, UserDto userDto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        // Only update allowed fields for profile update
        if (userDto.getName() != null) {
            user.setName(userDto.getName());
        }
        if (userDto.getPhone() != null) {
            user.setPhone(userDto.getPhone());
        }
        if (userDto.getAddress() != null) {
            user.setAddress(userDto.getAddress());
        }
        if (userDto.getAvatar() != null) {
            user.setAvatar(userDto.getAvatar());
        }

        User updatedUser = userRepository.save(user);
        log.info("User profile updated successfully: {}", updatedUser.getEmail());

        return mapToDto(updatedUser);
    }

    @Override
    public UserDto updateUserRole(Long id, String role) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        try {
            Role newRole = Role.valueOf(role.toUpperCase());
            user.setRole(newRole);
            User updatedUser = userRepository.save(user);
            log.info("User role updated successfully: {} -> {}", user.getEmail(), newRole);
            return mapToDto(updatedUser);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid role: " + role);
        }
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
        log.info("User deleted successfully with id: {}", id);
    }

    @Override
    public void enableUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        user.setEnabled(true);
        userRepository.save(user);
        log.info("User enabled: {}", user.getEmail());
    }

    @Override
    public void disableUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        user.setEnabled(false);
        userRepository.save(user);
        log.info("User disabled: {}", user.getEmail());
    }

    @Override
    public void updateLastLogin(String email) {
        String e = email.trim().toLowerCase();
        userRepository.findByEmail(e).ifPresent(user -> {
            user.setLastLogin(LocalDateTime.now());
            userRepository.save(user);
        });
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email.trim().toLowerCase());
    }

    private UserDto mapToDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .address(user.getAddress())
                .avatar(user.getAvatar())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .lastLogin(user.getLastLogin())
                .enabled(user.isEnabled())
                .build();
    }
}
