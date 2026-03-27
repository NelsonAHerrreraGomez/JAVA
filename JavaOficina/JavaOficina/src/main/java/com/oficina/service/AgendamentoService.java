package com.oficina.service;

import com.oficina.model.Agendamento;
import com.oficina.repository.AgendamentoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AgendamentoService {
    @Autowired
    private AgendamentoRepository repository;

    public List<Agendamento> findAll() { return repository.findAll(); }
    public Agendamento findById(Long id) { return repository.findById(id).orElseThrow(); }
    public Agendamento save(Agendamento agendamento) { return repository.save(agendamento); }
    public void delete(Long id) { repository.deleteById(id); }
}