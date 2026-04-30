package com.clinica.agendamentos.service;

import com.clinica.agendamentos.dto.response.ProfissionalResponse;
import com.clinica.agendamentos.repository.ProfissionalRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProfissionalService {

    private final ProfissionalRepository repo;

    public ProfissionalService(ProfissionalRepository repo) {
        this.repo = repo;
    }

    @Transactional(readOnly = true)
    public List<ProfissionalResponse> listar() {
        return repo.findAll().stream().map(ProfissionalResponse::de).toList();
    }
}
