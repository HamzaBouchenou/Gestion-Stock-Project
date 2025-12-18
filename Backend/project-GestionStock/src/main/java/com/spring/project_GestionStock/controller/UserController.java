package com.spring.project_GestionStock.controller;

import java.util.List;
import java.util.Optional;

import com.spring.project_GestionStock.dto.UserDTO;
import com.spring.project_GestionStock.dto.auth.UpdateProfileRequest;
import com.spring.project_GestionStock.enums.UserStatus;
import com.spring.project_GestionStock.model.User;
import com.spring.project_GestionStock.security.CustomUserDetails;
import com.spring.project_GestionStock.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // ----------- CREATE -----------
    @GetMapping
    public List<UserDTO> getAllManagers() {
        return userService.getAllManagers();
    }

    // ----------- UPDATE -----------
    // ADMIN dashboard (approvals page)
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/managers")
    public List<UserDTO> getManagersByStatus(@RequestParam UserStatus status) {
        return userService.getManagersByStatus(status);
    }

    // ----------- DELETE -----------
    @PutMapping("/managers/{id}/approve")
    public UserDTO approveManager(@PathVariable Long id) {
        return userService.approveManager(id);
    }

    @PutMapping("/managers/{id}/reject")
    public UserDTO rejectManager(@PathVariable Long id) {
        return userService.rejectManager(id);
    }
    // ----------- GET ALL -----------
    @GetMapping("/{id}")
    public Optional<User> getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @GetMapping("/me")
    public ResponseEntity<UserDTO> getCurrentUser(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User user = userDetails.getUser();
        return ResponseEntity.ok(userService.getUserById(user.getId())
                .map(u -> new UserDTO(
                        u.getId(),
                        u.getUsername(),
                        u.getEmail(),
                        u.getRole(),
                        u.getStatus(),
                        u.getCreatedAt(),
                        null
                ))
                .orElseThrow(() -> new RuntimeException("User not found")));
    }

    @PutMapping("/me")
    public ResponseEntity<UserDTO> updateCurrentUser(@RequestBody UpdateProfileRequest request,
                                                     Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User user = userDetails.getUser();
        UserDTO updated = userService.updateProfile(user.getId(), request);
        return ResponseEntity.ok(updated);
    }
    // ----------- MAPPERS -----------
}
