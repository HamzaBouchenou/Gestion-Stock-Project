package com.spring.project_GestionStock.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.spring.project_GestionStock.model.Client;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
}
