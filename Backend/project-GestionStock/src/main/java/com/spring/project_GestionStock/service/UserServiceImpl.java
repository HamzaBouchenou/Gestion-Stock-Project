package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.UserDTO;
import com.spring.project_GestionStock.dto.auth.UpdateProfileRequest;
import com.spring.project_GestionStock.enums.UserRole;
import com.spring.project_GestionStock.enums.UserStatus;
import com.spring.project_GestionStock.model.User;
import com.spring.project_GestionStock.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private UserDTO toDTO(User user) {
        if (user == null) return null;

        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        dto.setStatus(user.getStatus());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setTransactions(null); // pour éviter boucle infinie
        return dto;
    }

    // ADMIN approves manager
    @Override
    public UserDTO approveManager(Long id) {
        User user = getUserById(id).orElseThrow(
                () -> new RuntimeException("Utilisateur non trouvé avec id: " + id)
        );
        user.setStatus(UserStatus.APPROVED);
        return toDTO(userRepository.save(user));
    }

    // ADMIN rejects manager
    @Override
    public UserDTO rejectManager(Long id) {
        User user = getUserById(id).orElseThrow(
                () -> new RuntimeException("Utilisateur non trouvé avec id: " + id)
        );
        user.setStatus(UserStatus.REJECTED);
        return toDTO(userRepository.save(user));
    }

    // Get all managers
    @Override
    public List<UserDTO> getAllManagers() {
        return userRepository.findByRole(UserRole.MANAGER)
                .stream()
                .map(this::toDTO)
                .toList();
    }
    @Override
    public List<UserDTO> getManagersByStatus(UserStatus status) {
        return userRepository.findByRoleAndStatus(UserRole.MANAGER,status)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    @Override
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public UserDTO updateProfile(Long id, UpdateProfileRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            user.setUsername(request.getUsername().trim());
        }

        if (request.getNewPassword() != null && !request.getNewPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        }

        User saved = userRepository.save(user);
        return toDTO(saved);
    }
}
