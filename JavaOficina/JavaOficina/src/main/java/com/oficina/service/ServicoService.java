package com.oficina.service;

import com.oficina.model.Servico;
import com.oficina.repository.ServicoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServicoService {
    @Autowired
    private ServicoRepository repository;

    public List<Servico> findAll() { return repository.findAll(); }
    public Servico findById(Long id) { return repository.findById(id).orElseThrow(); }
    public Servico save(Servico servico) { return repository.save(servico); }
    public void delete(Long id) { repository.deleteById(id); }
}