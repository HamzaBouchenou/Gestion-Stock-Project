package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.UserDTO;
import com.spring.project_GestionStock.dto.auth.UpdateProfileRequest;
import com.spring.project_GestionStock.enums.UserRole;
import com.spring.project_GestionStock.enums.UserStatus;
import com.spring.project_GestionStock.model.User;

import java.util.List;
import java.util.Optional;

public interface UserService {

    UserDTO approveManager(Long id);

    UserDTO rejectManager(Long id) ;

    Optional<User> getUserById(Long id);

    List<UserDTO> getAllManagers();// pour Transaction
    List<UserDTO> getManagersByStatus(UserStatus status);

    UserDTO updateProfile(Long id, UpdateProfileRequest request);


}
