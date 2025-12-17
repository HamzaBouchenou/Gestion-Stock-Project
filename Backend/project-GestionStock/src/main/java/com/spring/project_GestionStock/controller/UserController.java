package com.spring.project_GestionStock.controller;

import java.util.List;
import java.util.Optional;

import com.spring.project_GestionStock.enums.UserStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.spring.project_GestionStock.dto.UserDTO;
import com.spring.project_GestionStock.model.User;
import com.spring.project_GestionStock.service.UserService;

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
    // ----------- MAPPERS -----------
}
