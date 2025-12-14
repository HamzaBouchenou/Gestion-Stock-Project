package com.spring.project_GestionStock.controller;

import com.spring.project_GestionStock.dto.TransactionDTO;
import com.spring.project_GestionStock.model.Transaction;
import com.spring.project_GestionStock.service.TransactionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transactions")
@CrossOrigin("*")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    // --- CREATE Transaction ---
    @PostMapping
    public TransactionDTO createTransaction(@RequestBody Transaction transaction) {
        return transactionService.createTransaction(transaction);
    }

    // --- UPDATE Transaction ---
    @PutMapping("/{id}")
    public TransactionDTO updateTransaction(@PathVariable Long id,
                                            @RequestBody Transaction transaction) {
        return transactionService.updateTransaction(id, transaction);
    }

    // --- DELETE Transaction ---
    @DeleteMapping("/{id}")
    public String deleteTransaction(@PathVariable Long id) {
        transactionService.deleteTransaction(id);
        return "Transaction supprimée avec succès";
    }

    // --- GET Transaction by ID ---
    @GetMapping("/{id}")
    public TransactionDTO getTransactionById(@PathVariable Long id) {
        return transactionService.getTransactionById(id);
    }

    // --- GET ALL Transactions ---
    @GetMapping
    public List<TransactionDTO> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    // --- GET Transactions by Client ---
    @GetMapping("/client/{clientId}")
    public List<TransactionDTO> getTransactionsByClient(@PathVariable Long clientId) {
        return transactionService.getTransactionsByClientId(clientId);
    }

    // --- GET Transactions by Supplier ---
    @GetMapping("/supplier/{supplierId}")
    public List<TransactionDTO> getTransactionsBySupplier(@PathVariable Long supplierId) {
        return transactionService.getTransactionsBySupplierId(supplierId);
    }

    // --- GET Transactions by User ---
    @GetMapping("/user/{userId}")
    public List<TransactionDTO> getTransactionsByUser(@PathVariable Long userId) {
        return transactionService.getTransactionsByUserId(userId);
    }
}
