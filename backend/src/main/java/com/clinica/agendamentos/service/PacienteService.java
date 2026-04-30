package com.clinica.agendamentos.service;

import com.clinica.agendamentos.domain.entity.Paciente;
import com.clinica.agendamentos.dto.request.PacienteRequest;
import com.clinica.agendamentos.dto.response.PacienteResponse;
import com.clinica.agendamentos.exception.CpfDuplicadoException;
import com.clinica.agendamentos.repository.PacienteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PacienteService {

    private final PacienteRepository repo;

    public PacienteService(PacienteRepository repo) {
        this.repo = repo;
    }

    @Transactional
    public PacienteResponse cadastrar(PacienteRequest req) {
        String cpf = soDigitos(req.cpf());
        if (repo.existsByCpf(cpf)) {
            throw new CpfDuplicadoException(cpf);
        }

        Paciente p = new Paciente();
        p.setNome(req.nome().trim());
        p.setCpf(cpf);
        p.setTelefone(req.telefone());
        p.setEmail(req.email());

        return PacienteResponse.de(repo.save(p));
    }

    @Transactional(readOnly = true)
    public List<PacienteResponse> listar() {
        return repo.findAll().stream().map(PacienteResponse::de).toList();
    }

    private static String soDigitos(String cpf) {
        return cpf == null ? null : cpf.replaceAll("\\D", "");
    }
}
