package com.oficina.service;

import com.oficina.model.Cliente;
import com.oficina.repository.ClienteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClienteService {
    @Autowired
    private ClienteRepository repository;

    public List<Cliente> findAll() { return repository.findAll(); }
    public Cliente findById(Long id) { return repository.findById(id).orElseThrow(); }
    public Cliente save(Cliente cliente) { return repository.save(cliente); }
    public void delete(Long id) { repository.deleteById(id); }
}