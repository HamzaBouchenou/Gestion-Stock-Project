package com.spring.project_GestionStock.repository;

import com.spring.project_GestionStock.model.Transaction; // Assurez-vous d'importer votre entité Transaction
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

}