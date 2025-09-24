package com.petmarketplace.service;

import com.petmarketplace.entity.Veterinarian;

import java.util.List;

public interface VeterinarianService {

    List<Veterinarian> getAllVets();

    Veterinarian getVetById(Long id);

    List<Veterinarian> searchVetsByLocation(Double latitude, Double longitude, Double radius);

    List<String> getDistricts();

    Veterinarian createVeterinarian(Veterinarian veterinarian);

    Veterinarian updateVeterinarian(Long id, Veterinarian veterinarian);

    void deleteVeterinarian(Long id);
}
