package com.petmarketplace.service.impl;

import com.petmarketplace.entity.Veterinarian;
import com.petmarketplace.repository.VeterinarianRepository;
import com.petmarketplace.service.VeterinarianService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class VeterinarianServiceImpl implements VeterinarianService {

    private final VeterinarianRepository veterinarianRepository;

    @Override
    public List<Veterinarian> getAllVets() {
        log.info("Getting all active veterinarians");
        return veterinarianRepository.findByActiveTrue();
    }

    @Override
    public Veterinarian getVetById(Long id) {
        log.info("Getting veterinarian with id: {}", id);
        return veterinarianRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Veterinarian not found"));
    }

    @Override
    public List<Veterinarian> searchVetsByLocation(Double latitude, Double longitude, Double radius) {
        log.info("Searching veterinarians near lat: {}, lng: {}, radius: {}", latitude, longitude, radius);

        if (latitude == null || longitude == null || radius == null) {
            throw new RuntimeException("Latitude, longitude, and radius are required");
        }

        return veterinarianRepository.findByLocationAndRadius(latitude, longitude, radius);
    }

    @Override
    public List<String> getDistricts() {
        log.info("Getting all veterinarian districts");
        return veterinarianRepository.findDistinctDistricts();
    }

    @Override
    public Veterinarian createVeterinarian(Veterinarian veterinarian) {
        log.info("Creating new veterinarian: {}", veterinarian.getName());
        veterinarian.setActive(true);
        return veterinarianRepository.save(veterinarian);
    }

    @Override
    public Veterinarian updateVeterinarian(Long id, Veterinarian veterinarian) {
        log.info("Updating veterinarian with id: {}", id);
        Veterinarian existingVet = getVetById(id);

        existingVet.setName(veterinarian.getName());
        existingVet.setSpecialization(veterinarian.getSpecialization());
        existingVet.setClinic(veterinarian.getClinic());
        existingVet.setAddress(veterinarian.getAddress());
        existingVet.setDistrict(veterinarian.getDistrict());
        existingVet.setCity(veterinarian.getCity());
        existingVet.setPhone(veterinarian.getPhone());
        existingVet.setEmail(veterinarian.getEmail());
        existingVet.setWebsite(veterinarian.getWebsite());
        existingVet.setDescription(veterinarian.getDescription());
        existingVet.setWorkingHours(veterinarian.getWorkingHours());
        existingVet.setLatitude(veterinarian.getLatitude());
        existingVet.setLongitude(veterinarian.getLongitude());
        existingVet.setImage(veterinarian.getImage());
        existingVet.setActive(veterinarian.isActive());

        return veterinarianRepository.save(existingVet);
    }

    @Override
    public void deleteVeterinarian(Long id) {
        log.info("Deleting veterinarian with id: {}", id);
        Veterinarian veterinarian = getVetById(id);
        veterinarian.setActive(false);
        veterinarianRepository.save(veterinarian);
    }
}
