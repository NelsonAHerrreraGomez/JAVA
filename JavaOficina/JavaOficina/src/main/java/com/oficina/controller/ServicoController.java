package com.oficina.controller;

import com.oficina.model.Servico;
import com.oficina.service.ServicoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/servicos")
public class ServicoController {
    @Autowired
    private ServicoService service;

    @GetMapping
    public List<Servico> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Servico getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public Servico create(@RequestBody Servico servico) { return service.save(servico); }

    @PutMapping("/{id}")
    public Servico update(@PathVariable Long id, @RequestBody Servico servico) {
        servico.setId(id);
        return service.save(servico);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}