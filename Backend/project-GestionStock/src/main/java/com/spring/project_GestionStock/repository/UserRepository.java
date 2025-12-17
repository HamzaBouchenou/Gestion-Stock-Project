package com.spring.project_GestionStock.repository;

import com.spring.project_GestionStock.enums.UserRole;
import com.spring.project_GestionStock.enums.UserStatus;
import com.spring.project_GestionStock.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    List<User> findByRole(UserRole role);
    Boolean existsByUsername(String username);
    Boolean existsByEmail(String email);
    List<User> findByRoleAndStatus(UserRole role, UserStatus status);
    Optional<User> findByUsernameOrEmail(String username,String email);


}