package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.TransactionDTO;
import com.spring.project_GestionStock.model.Transaction;

import java.util.List;
import java.util.Optional;

public interface TransactionService {

    TransactionDTO createTransaction(Transaction transaction);

    TransactionDTO updateTransaction(Long id, Transaction transaction);

    void deleteTransaction(Long id);

    TransactionDTO getTransactionById(Long id);

    List<TransactionDTO> getAllTransactions();

    List<TransactionDTO> getTransactionsByClientId(Long clientId);

    List<TransactionDTO> getTransactionsBySupplierId(Long supplierId);

    List<TransactionDTO> getTransactionsByUserId(Long userId);

    Optional<Transaction> getTransactionEntityById(Long id);
    
    TransactionDTO createPurchase(Long productId, Long supplierId, Integer quantity, double unitPrice, Long userId, String description);
    
    TransactionDTO createSale(Long productId, Long clientId, Integer quantity, double unitPrice, Long userId, String description);
    
    TransactionDTO createReturnToSupplier(Long productId, Long supplierId, Integer quantity, double unitPrice, Long userId, String description);

    TransactionDTO createPurchase(Long productId, Long supplierId, int quantity, double unitPrice);

    TransactionDTO createSale(Long productId, Long clientId, int quantity, double unitPrice);
}