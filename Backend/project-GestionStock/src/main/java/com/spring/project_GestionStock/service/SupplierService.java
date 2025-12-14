package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.SupplierDTO;
import com.spring.project_GestionStock.model.Supplier;

import java.util.List;
import java.util.Optional;

public interface SupplierService {

    SupplierDTO createSupplier(Supplier supplier);

    SupplierDTO updateSupplier(Long id, Supplier supplier);

    void deleteSupplier(Long id);

    SupplierDTO getSupplierById(Long id);

    List<SupplierDTO> getAllSuppliers();

    Optional<Supplier> getSupplierEntityById(Long id); // pour Transaction
}
