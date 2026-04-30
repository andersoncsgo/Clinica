package com.clinica.agendamentos.service;

import com.clinica.agendamentos.domain.entity.Agendamento;
import com.clinica.agendamentos.domain.entity.Paciente;
import com.clinica.agendamentos.domain.entity.Profissional;
import com.clinica.agendamentos.domain.enums.StatusAgendamento;
import com.clinica.agendamentos.dto.request.AgendamentoRequest;
import com.clinica.agendamentos.dto.request.CancelamentoRequest;
import com.clinica.agendamentos.dto.response.AgendamentoResponse;
import com.clinica.agendamentos.exception.AgendamentoJaCanceladoException;
import com.clinica.agendamentos.exception.AgendamentoNoPassadoException;
import com.clinica.agendamentos.exception.ConflitoHorarioException;
import com.clinica.agendamentos.exception.RecursoNaoEncontradoException;
import com.clinica.agendamentos.exception.RegraNegocioException;
import com.clinica.agendamentos.repository.AgendamentoRepository;
import com.clinica.agendamentos.repository.PacienteRepository;
import com.clinica.agendamentos.repository.ProfissionalRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class AgendamentoService {

    private final AgendamentoRepository agendamentos;
    private final PacienteRepository pacientes;
    private final ProfissionalRepository profissionais;
    private final Clock clock;

    public AgendamentoService(AgendamentoRepository agendamentos,
                              PacienteRepository pacientes,
                              ProfissionalRepository profissionais,
                              Clock clock) {
        this.agendamentos = agendamentos;
        this.pacientes = pacientes;
        this.profissionais = profissionais;
        this.clock = clock;
    }

    @Transactional
    public AgendamentoResponse criar(AgendamentoRequest req) {
        if (req.dataHora().isBefore(LocalDateTime.now(clock))) {
            throw new AgendamentoNoPassadoException();
        }

        Paciente paciente = pacientes.findById(req.pacienteId())
                .orElseThrow(() -> new RecursoNaoEncontradoException(
                        "Paciente nao encontrado com id " + req.pacienteId()));

        Profissional profissional = profissionais.findById(req.profissionalId())
                .orElseThrow(() -> new RecursoNaoEncontradoException(
                        "Profissional nao encontrado com id " + req.profissionalId()));

        boolean conflito = agendamentos.existsByProfissionalIdAndDataHoraAndStatus(
                profissional.getId(), req.dataHora(), StatusAgendamento.AGENDADO);
        if (conflito) {
            throw new ConflitoHorarioException();
        }

        Agendamento ag = new Agendamento();
        ag.setPaciente(paciente);
        ag.setProfissional(profissional);
        ag.setDataHora(req.dataHora());
        ag.setTipoAtendimento(req.tipoAtendimento());
        ag.setStatus(StatusAgendamento.AGENDADO);

        return AgendamentoResponse.de(agendamentos.save(ag));
    }

    @Transactional(readOnly = true)
    public List<AgendamentoResponse> listar(Long pacienteId, Long profissionalId, StatusAgendamento status) {
        Specification<Agendamento> spec = (root, query, cb) -> {
            List<Predicate> filtros = new ArrayList<>();
            if (pacienteId != null) {
                filtros.add(cb.equal(root.get("paciente").get("id"), pacienteId));
            }
            if (profissionalId != null) {
                filtros.add(cb.equal(root.get("profissional").get("id"), profissionalId));
            }
            if (status != null) {
                filtros.add(cb.equal(root.get("status"), status));
            }
            return cb.and(filtros.toArray(new Predicate[0]));
        };

        return agendamentos.findAll(spec).stream().map(AgendamentoResponse::de).toList();
    }

    @Transactional
    public AgendamentoResponse cancelar(Long id, CancelamentoRequest req) {
        if (req == null || req.motivoCancelamento() == null || req.motivoCancelamento().isBlank()) {
            throw new RegraNegocioException("Motivo do cancelamento e obrigatorio.");
        }

        Agendamento ag = agendamentos.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException(
                        "Agendamento nao encontrado com id " + id));

        if (ag.getStatus() == StatusAgendamento.CANCELADO) {
            throw new AgendamentoJaCanceladoException();
        }

        ag.setStatus(StatusAgendamento.CANCELADO);
        ag.setMotivoCancelamento(req.motivoCancelamento().trim());

        return AgendamentoResponse.de(ag);
    }
}
