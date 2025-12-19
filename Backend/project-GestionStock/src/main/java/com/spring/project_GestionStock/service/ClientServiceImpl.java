package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.ClientDTO;
import com.spring.project_GestionStock.model.Client;
import com.spring.project_GestionStock.repository.ClientRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;

    public ClientServiceImpl(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    // --- Convertir Client Entity en ClientDTO ---
    private ClientDTO toDTO(Client client) {
        if (client == null)
            return null;

        ClientDTO dto = new ClientDTO();
        dto.setId(client.getId());
        dto.setName(client.getName());
        dto.setContact(client.getContact());
        dto.setEmail(client.getEmail());
        dto.setIsActive(client.getIsActive());
        dto.setTransactions(null); // pour éviter boucle infinie
        return dto;
    }

    // --- Create Client ---
    @Override
    public ClientDTO createClient(Client client) {
        return toDTO(clientRepository.save(client));
    }

    // --- Update Client ---
    @Override
    public ClientDTO updateClient(Long id, Client client) {
        Client existing = getClientEntityById(id).orElseThrow(
                () -> new RuntimeException("Client non trouvé avec id: " + id));

        existing.setName(client.getName());
        existing.setContact(client.getContact());
        existing.setEmail(client.getEmail());

        return toDTO(clientRepository.save(existing));
    }

    // --- Soft Delete Client ---
    @Override
    public void deleteClient(Long id) {
        Client client = getClientEntityById(id).orElseThrow(
                () -> new RuntimeException("Client non trouvé avec id: " + id));
        client.setIsActive(false);
        clientRepository.save(client);
    }

    // --- Get Client by ID ---
    @Override
    public ClientDTO getClientById(Long id) {
        return toDTO(getClientEntityById(id).orElseThrow(
                () -> new RuntimeException("Client non trouvé avec id: " + id)));
    }

    // --- Get all Active Clients ---
    @Override
    public List<ClientDTO> getAllClients() {
        return clientRepository.findByIsActiveTrue()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // --- Get Client Entity by ID (interne) ---
    @Override
    public Optional<Client> getClientEntityById(Long id) {
        return clientRepository.findById(id);
    }
}
