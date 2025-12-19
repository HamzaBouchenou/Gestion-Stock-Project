package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.SupplierDTO;
import com.spring.project_GestionStock.model.Supplier;
import com.spring.project_GestionStock.repository.SupplierRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class SupplierServiceImpl implements SupplierService {

    private final SupplierRepository supplierRepository;

    public SupplierServiceImpl(SupplierRepository supplierRepository) {
        this.supplierRepository = supplierRepository;
    }

    // --- Convertir Supplier Entity en SupplierDTO ---
    private SupplierDTO toDTO(Supplier supplier) {
        if (supplier == null)
            return null;

        SupplierDTO dto = new SupplierDTO();
        dto.setId(supplier.getId());
        dto.setName(supplier.getName());
        dto.setContactInfo(supplier.getContactInfo());
        dto.setAdress(supplier.getAdress());
        dto.setIsActive(supplier.getIsActive());
        return dto;
    }

    // --- Create Supplier ---
    @Override
    public SupplierDTO createSupplier(Supplier supplier) {
        return toDTO(supplierRepository.save(supplier));
    }

    // --- Update Supplier ---
    @Override
    public SupplierDTO updateSupplier(Long id, Supplier supplier) {
        Supplier existing = getSupplierEntityById(id).orElseThrow(
                () -> new RuntimeException("Fournisseur non trouvé avec id: " + id));

        existing.setName(supplier.getName());
        existing.setContactInfo(supplier.getContactInfo());
        existing.setAdress(supplier.getAdress());

        return toDTO(supplierRepository.save(existing));
    }

    // --- Soft Delete Supplier ---
    @Override
    public void deleteSupplier(Long id) {
        Supplier supplier = getSupplierEntityById(id).orElseThrow(
                () -> new RuntimeException("Fournisseur non trouvé avec id: " + id));
        supplier.setIsActive(false);
        supplierRepository.save(supplier);
    }

    // --- Get Supplier by ID ---
    @Override
    public SupplierDTO getSupplierById(Long id) {
        return toDTO(getSupplierEntityById(id).orElseThrow(
                () -> new RuntimeException("Fournisseur non trouvé avec id: " + id)));
    }

    // --- Get all Active Suppliers ---
    @Override
    public List<SupplierDTO> getAllSuppliers() {
        return supplierRepository.findByIsActiveTrue()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // --- Get Supplier Entity by ID (interne) ---
    @Override
    public Optional<Supplier> getSupplierEntityById(Long id) {
        return supplierRepository.findById(id);
    }
}
