package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.UserDTO;
import com.spring.project_GestionStock.model.User;

import java.util.List;
import java.util.Optional;

public interface UserService {

    UserDTO createUser(User user);

    UserDTO updateUser(Long id, User user);

    void deleteUser(Long id);

    UserDTO getUserById(Long id);

    List<UserDTO> getAllUsers();

    Optional<User> getUserEntityById(Long id); // pour Transaction

}
