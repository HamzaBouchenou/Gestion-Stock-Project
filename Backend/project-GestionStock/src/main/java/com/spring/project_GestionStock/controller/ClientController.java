package com.spring.project_GestionStock.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.spring.project_GestionStock.dto.ClientDTO;
import com.spring.project_GestionStock.model.Client;
import com.spring.project_GestionStock.service.ClientService;

@RestController
@RequestMapping("/clients")
@CrossOrigin(origins = "*")
public class ClientController {

    private final ClientService clientService;

    public ClientController(ClientService clientService) {
        this.clientService = clientService;
    }

    // ----------- CREATE -----------
    @PostMapping
    public ClientDTO createClient(@RequestBody ClientDTO dto) {
        Client client = mapToEntity(dto);
        return clientService.createClient(client); // déjà DTO
    }

    // ----------- UPDATE -----------
    @PutMapping("/{id}")
    public ClientDTO updateClient(@PathVariable Long id, @RequestBody ClientDTO dto) {
        Client client = mapToEntity(dto);
        return clientService.updateClient(id, client); // déjà DTO
    }

    // ----------- DELETE -----------
    @DeleteMapping("/{id}")
    public String deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
        return "Client deleted successfully";
    }

    // ----------- GET BY ID -----------
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/{id}")
    public ClientDTO getClientById(@PathVariable Long id) {
        return clientService.getClientById(id); // déjà DTO
    }

    // ----------- GET ALL -----------
    @GetMapping
    public List<ClientDTO> getAllClients() {
        return clientService.getAllClients(); // déjà List<ClientDTO>
    }

    // ----------- MAPPERS pour POST/PUT -----------
    private Client mapToEntity(ClientDTO dto) {
        if (dto == null)
            return null;

        Client client = new Client();
        client.setId(dto.getId());
        client.setName(dto.getName());
        client.setEmail(dto.getEmail());
        client.setContact(dto.getContact());
        return client;
    }
}
