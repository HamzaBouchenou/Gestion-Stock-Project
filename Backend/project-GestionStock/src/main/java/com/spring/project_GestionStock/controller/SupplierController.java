package com.spring.project_GestionStock.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.spring.project_GestionStock.dto.SupplierDTO;
import com.spring.project_GestionStock.model.Supplier;
import com.spring.project_GestionStock.service.SupplierService;

@RestController
@RequestMapping("/suppliers")
@CrossOrigin(origins = "*")
public class SupplierController {

    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    // ----------- CREATE -----------
    @PostMapping
    public SupplierDTO createSupplier(@RequestBody SupplierDTO dto) {
        Supplier supplier = mapToEntity(dto);
        return supplierService.createSupplier(supplier); // service renvoie déjà DTO
    }

    // ----------- UPDATE -----------
    @PutMapping("/{id}")
    public SupplierDTO updateSupplier(@PathVariable Long id, @RequestBody SupplierDTO dto) {
        Supplier supplier = mapToEntity(dto);
        return supplierService.updateSupplier(id, supplier); // service renvoie déjà DTO
    }

    // ----------- DELETE -----------
    @DeleteMapping("/{id}")
    public String deleteSupplier(@PathVariable Long id) {
        supplierService.deleteSupplier(id);
        return "Supplier deleted successfully";
    }

    // ----------- GET BY ID -----------
    @GetMapping("/{id}")
    public SupplierDTO getSupplierById(@PathVariable Long id) {
        return supplierService.getSupplierById(id); // déjà DTO
    }

    // ----------- GET ALL -----------
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @GetMapping
    public List<SupplierDTO> getAllSuppliers() {
        return supplierService.getAllSuppliers(); // déjà List<SupplierDTO>
    }

    // ----------- MAPPERS pour POST/PUT -----------
    private Supplier mapToEntity(SupplierDTO dto) {
        if (dto == null)
            return null;

        Supplier supplier = new Supplier();
        supplier.setId(dto.getId());
        supplier.setName(dto.getName());
        supplier.setContactInfo(dto.getContactInfo());
        supplier.setAdress(dto.getAdress());
        return supplier;
    }
}
