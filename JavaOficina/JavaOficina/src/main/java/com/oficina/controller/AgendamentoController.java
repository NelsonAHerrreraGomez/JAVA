package com.oficina.controller;

import com.oficina.model.Agendamento;
import com.oficina.service.AgendamentoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agendamentos")
public class AgendamentoController {
    @Autowired
    private AgendamentoService service;

    @GetMapping
    public List<Agendamento> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Agendamento getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public Agendamento create(@RequestBody Agendamento agendamento) { return service.save(agendamento); }

    @PutMapping("/{id}")
    public Agendamento update(@PathVariable Long id, @RequestBody Agendamento agendamento) {
        agendamento.setId(id);
        return service.save(agendamento);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}