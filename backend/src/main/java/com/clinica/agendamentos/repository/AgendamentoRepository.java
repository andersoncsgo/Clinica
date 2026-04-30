package com.clinica.agendamentos.repository;

import com.clinica.agendamentos.domain.entity.Agendamento;
import com.clinica.agendamentos.domain.enums.StatusAgendamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDateTime;

public interface AgendamentoRepository
        extends JpaRepository<Agendamento, Long>, JpaSpecificationExecutor<Agendamento> {

    boolean existsByProfissionalIdAndDataHoraAndStatus(
            Long profissionalId, LocalDateTime dataHora, StatusAgendamento status);
}
