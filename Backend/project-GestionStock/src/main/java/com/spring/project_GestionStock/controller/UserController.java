package com.spring.project_GestionStock.controller;

import java.util.List;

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
    @PostMapping
    public UserDTO createUser(@RequestBody UserDTO dto) {
        User user = mapToEntity(dto);              
        return userService.createUser(user);       
    }

    // ----------- UPDATE -----------
    @PutMapping("/{id}")
    public UserDTO updateUser(@PathVariable Long id, @RequestBody UserDTO dto) {
        User user = mapToEntity(dto);              
        return userService.updateUser(id, user);   
    }

    // ----------- DELETE -----------
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return "User deleted successfully";
    }

    // ----------- GET BY ID -----------
    @GetMapping("/{id}")
    public UserDTO getUserById(@PathVariable Long id) {
        return userService.getUserById(id);       
    }

    // ----------- GET ALL -----------
    @GetMapping
    public List<UserDTO> getAllUsers() {
        return userService.getAllUsers();         
    }

    // ----------- MAPPERS -----------
    private User mapToEntity(UserDTO dto) {
        if (dto == null) return null;

        User user = new User();
        user.setId(dto.getId());
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setRole(dto.getRole());
        return user;
    }
}
