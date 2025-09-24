package com.petmarketplace.service;

import com.petmarketplace.entity.MedicalRecord;
import com.petmarketplace.entity.Pet;
import com.petmarketplace.entity.Vaccination;

import java.util.List;

public interface PetService {

    List<Pet> getUserPets(String userEmail);

    List<Pet> getAllPets();

    Pet getPetById(Long id, String userEmail);

    Pet addPet(Pet pet, String userEmail);

    Pet updatePet(Long id, Pet pet, String userEmail);

    void deletePet(Long id, String userEmail);

    MedicalRecord addMedicalRecord(Long petId, MedicalRecord record, String userEmail);

    Vaccination addVaccination(Long petId, Vaccination vaccination, String userEmail);
}
