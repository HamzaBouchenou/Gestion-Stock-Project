package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.ClientDTO;
import com.spring.project_GestionStock.model.Client;

import java.util.List;
import java.util.Optional;

public interface ClientService {

    ClientDTO createClient(Client client);

    ClientDTO updateClient(Long id, Client client);

    void deleteClient(Long id);

    ClientDTO getClientById(Long id);

    List<ClientDTO> getAllClients();

    Optional<Client> getClientEntityById(Long id); 
}
