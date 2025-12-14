package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.UserDTO;
import com.spring.project_GestionStock.model.User;
import com.spring.project_GestionStock.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // --- Convertir User Entity en UserDTO ---
    private UserDTO toDTO(User user) {
        if (user == null) return null;

        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setPassword(user.getPassword());
        dto.setRole(user.getRole());
        dto.setTransactions(null); // pour éviter boucle infinie
        return dto;
    }

    // --- Create User ---
    @Override
    public UserDTO createUser(User user) {
        return toDTO(userRepository.save(user));
    }

    // --- Update User ---
    @Override
    public UserDTO updateUser(Long id, User user) {
        User existing = getUserEntityById(id).orElseThrow(
                () -> new RuntimeException("Utilisateur non trouvé avec id: " + id)
        );

        existing.setUsername(user.getUsername());
        existing.setEmail(user.getEmail());
        existing.setPassword(user.getPassword());
        existing.setRole(user.getRole());

        return toDTO(userRepository.save(existing));
    }

    // --- Delete User ---
    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    // --- Get User by ID ---
    @Override
    public UserDTO getUserById(Long id) {
        return toDTO(getUserEntityById(id).orElseThrow(
                () -> new RuntimeException("Utilisateur non trouvé avec id: " + id)
        ));
    }

    // --- Get all Users ---
    @Override
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // --- Get User Entity by ID (interne) ---
    @Override
    public Optional<User> getUserEntityById(Long id) {
        return userRepository.findById(id);
    }
}
