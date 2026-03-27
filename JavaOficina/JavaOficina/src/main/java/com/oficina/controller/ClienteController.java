package com.oficina.controller;

import com.oficina.model.Cliente;
import com.oficina.service.ClienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {
    @Autowired
    private ClienteService service;

    @GetMapping
    public List<Cliente> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Cliente getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public Cliente create(@RequestBody Cliente cliente) { return service.save(cliente); }

    @PutMapping("/{id}")
    public Cliente update(@PathVariable Long id, @RequestBody Cliente cliente) {
        cliente.setId(id);
        return service.save(cliente);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}