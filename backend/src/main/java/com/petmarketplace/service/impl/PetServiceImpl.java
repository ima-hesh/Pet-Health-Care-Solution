package com.petmarketplace.service.impl;

import com.petmarketplace.entity.MedicalRecord;
import com.petmarketplace.entity.Pet;
import com.petmarketplace.entity.User;
import com.petmarketplace.entity.Vaccination;
import com.petmarketplace.repository.PetRepository;
import com.petmarketplace.repository.UserRepository;
import com.petmarketplace.service.PetService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class PetServiceImpl implements PetService {

    private final PetRepository petRepository;
    private final UserRepository userRepository;

    @Override
    public List<Pet> getUserPets(String userEmail) {
        log.info("Getting pets for user: {}", userEmail);
        return petRepository.findByUserEmail(userEmail);
    }

    @Override
    public List<Pet> getAllPets() {
        log.info("Getting all pets for admin");
        return petRepository.findAll();
    }

    @Override
    public Pet getPetById(Long id, String userEmail) {
        log.info("Getting pet with id: {} for user: {}", id, userEmail);
        Pet pet = petRepository.findByIdAndUserEmail(id, userEmail);
        if (pet == null) {
            throw new RuntimeException("Pet not found or access denied");
        }
        return pet;
    }

    @Override
    public Pet addPet(Pet pet, String userEmail) {
        log.info("Adding pet for user: {}", userEmail);
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        pet.setUser(user);
        return petRepository.save(pet);
    }

    @Override
    public Pet updatePet(Long id, Pet petDetails, String userEmail) {
        log.info("Updating pet with id: {} for user: {}", id, userEmail);
        Pet existingPet = getPetById(id, userEmail);

        existingPet.setName(petDetails.getName());
        existingPet.setType(petDetails.getType());
        existingPet.setBreed(petDetails.getBreed());
        existingPet.setAge(petDetails.getAge());
        existingPet.setWeight(petDetails.getWeight());
        existingPet.setColor(petDetails.getColor());
        existingPet.setMicrochipId(petDetails.getMicrochipId());
        existingPet.setAvatar(petDetails.getAvatar());

        return petRepository.save(existingPet);
    }

    @Override
    public void deletePet(Long id, String userEmail) {
        log.info("Deleting pet with id: {} for user: {}", id, userEmail);
        Pet pet = getPetById(id, userEmail);
        petRepository.delete(pet);
    }

    @Override
    public MedicalRecord addMedicalRecord(Long petId, MedicalRecord record, String userEmail) {
        log.info("Adding medical record for pet: {} by user: {}", petId, userEmail);
        Pet pet = getPetById(petId, userEmail);

        record.setPet(pet);
        return pet.getMedicalHistory().add(record) ? record : null;
    }

    @Override
    public Vaccination addVaccination(Long petId, Vaccination vaccination, String userEmail) {
        log.info("Adding vaccination for pet: {} by user: {}", petId, userEmail);
        Pet pet = getPetById(petId, userEmail);

        vaccination.setPet(pet);
        return pet.getVaccinations().add(vaccination) ? vaccination : null;
    }
}
