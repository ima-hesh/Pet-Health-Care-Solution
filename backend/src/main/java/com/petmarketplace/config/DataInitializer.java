package com.petmarketplace.config;

import com.petmarketplace.entity.*;
import com.petmarketplace.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final VeterinarianRepository veterinarianRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        log.info("Initializing application data...");
        
        // Initialize default users
        initializeUsers();
        
        // Initialize sample products
        initializeProducts();
        
        // Initialize sample veterinarians
        initializeVeterinarians();
        
        log.info("Data initialization completed!");
    }

    private void initializeUsers() {
        if (userRepository.findByEmail("admin@example.com").isEmpty()) {
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@example.com")
                    .password(passwordEncoder.encode("admin123"))
                    .phone("+1234567890")
                    .address("123 Admin St, Admin City")
                    .role(Role.ADMIN)
                    .enabled(true)
                    .accountNonExpired(true)
                    .accountNonLocked(true)
                    .credentialsNonExpired(true)
                    .build();
            userRepository.save(admin);
            log.info("Created admin user: admin@example.com");
        }

        if (userRepository.findByEmail("user@example.com").isEmpty()) {
            User user = User.builder()
                    .name("Regular User")
                    .email("user@example.com")
                    .password(passwordEncoder.encode("user123"))
                    .phone("+0987654321")
                    .address("456 User Ave, User Town")
                    .role(Role.USER)
                    .enabled(true)
                    .accountNonExpired(true)
                    .accountNonLocked(true)
                    .credentialsNonExpired(true)
                    .build();
            userRepository.save(user);
            log.info("Created regular user: user@example.com");
        }
    }

    private void initializeProducts() {
        if (productRepository.count() == 0) {
            Product product1 = Product.builder()
                    .name("Premium Dog Food")
                    .description("High-quality dog food with balanced nutrition")
                    .price(new BigDecimal("29.99"))
                    .category("Food")
                    .brand("PetCare Pro")
                    .image("dog-food.jpg")
                    .stockQuantity(100)
                    .tags("dog,food,premium")
                    .active(true)
                    .build();

            Product product2 = Product.builder()
                    .name("Cat Scratching Post")
                    .description("Durable scratching post for cats")
                    .price(new BigDecimal("49.99"))
                    .category("Toys")
                    .brand("CatPlay")
                    .image("scratching-post.jpg")
                    .stockQuantity(50)
                    .tags("cat,toy,scratching")
                    .active(true)
                    .build();

            Product product3 = Product.builder()
                    .name("Pet Carrier")
                    .description("Comfortable pet carrier for travel")
                    .price(new BigDecimal("79.99"))
                    .category("Accessories")
                    .brand("TravelPet")
                    .image("pet-carrier.jpg")
                    .stockQuantity(25)
                    .tags("carrier,travel,accessory")
                    .active(true)
                    .build();

            productRepository.saveAll(Arrays.asList(product1, product2, product3));
            log.info("Created {} sample products", 3);
        }
    }

    private void initializeVeterinarians() {
        if (veterinarianRepository.count() == 0) {
            Veterinarian vet1 = Veterinarian.builder()
                    .name("Dr. Sarah Johnson")
                    .specialization("General Veterinary Medicine")
                    .clinic("Happy Paws Veterinary Clinic")
                    .address("123 Pet Street")
                    .district("Downtown")
                    .city("Pet City")
                    .phone("+1-555-0101")
                    .email("dr.sarah@happypaws.com")
                    .website("www.happypaws.com")
                    .description("Experienced veterinarian specializing in small animals")
                    .image("vet1.jpg")
                    .workingHours("Mon-Fri: 8AM-6PM, Sat: 9AM-4PM")
                    .latitude(40.7128)
                    .longitude(-74.0060)
                    .active(true)
                    .build();

            Veterinarian vet2 = Veterinarian.builder()
                    .name("Dr. Michael Chen")
                    .specialization("Surgery and Emergency Care")
                    .clinic("Emergency Pet Hospital")
                    .address("456 Emergency Lane")
                    .district("Uptown")
                    .city("Pet City")
                    .phone("+1-555-0202")
                    .email("dr.michael@emergencypet.com")
                    .website("www.emergencypet.com")
                    .description("24/7 emergency veterinary care and surgery")
                    .image("vet2.jpg")
                    .workingHours("24/7 Emergency Service")
                    .latitude(40.7589)
                    .longitude(-73.9851)
                    .active(true)
                    .build();

            veterinarianRepository.saveAll(Arrays.asList(vet1, vet2));
            log.info("Created {} sample veterinarians", 2);
        }
    }
}

