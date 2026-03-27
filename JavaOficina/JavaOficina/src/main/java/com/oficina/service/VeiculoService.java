package com.oficina.service;

import com.oficina.model.Veiculo;
import com.oficina.repository.VeiculoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VeiculoService {
    @Autowired
    private VeiculoRepository repository;

    public List<Veiculo> findAll() { return repository.findAll(); }
    public Veiculo findById(Long id) { return repository.findById(id).orElseThrow(); }
    public Veiculo save(Veiculo veiculo) { return repository.save(veiculo); }
    public void delete(Long id) { repository.deleteById(id); }
}