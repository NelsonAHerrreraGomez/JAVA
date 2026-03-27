package com.oficina.controller;

import com.oficina.model.Veiculo;
import com.oficina.service.VeiculoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/veiculos")
public class VeiculoController {
    @Autowired
    private VeiculoService service;

    @GetMapping
    public List<Veiculo> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Veiculo getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public Veiculo create(@RequestBody Veiculo veiculo) { return service.save(veiculo); }

    @PutMapping("/{id}")
    public Veiculo update(@PathVariable Long id, @RequestBody Veiculo veiculo) {
        veiculo.setId(id);
        return service.save(veiculo);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}