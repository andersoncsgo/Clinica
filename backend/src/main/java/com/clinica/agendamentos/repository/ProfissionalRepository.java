package com.clinica.agendamentos.repository;

import com.clinica.agendamentos.domain.entity.Profissional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfissionalRepository extends JpaRepository<Profissional, Long> {
}
