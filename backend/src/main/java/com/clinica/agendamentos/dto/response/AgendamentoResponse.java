package com.clinica.agendamentos.dto.response;

import com.clinica.agendamentos.domain.entity.Agendamento;
import com.clinica.agendamentos.domain.enums.StatusAgendamento;
import com.clinica.agendamentos.domain.enums.TipoAtendimento;
import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDateTime;

@Schema(description = "Agendamento da clinica")
public record AgendamentoResponse(
        @Schema(example = "10") Long id,
        PacienteResponse paciente,
        ProfissionalResponse profissional,
        @Schema(example = "2026-12-31T10:30:00") LocalDateTime dataHora,
        @Schema(example = "CONSULTA") TipoAtendimento tipoAtendimento,
        @Schema(example = "AGENDADO") StatusAgendamento status,
        @Schema(example = "Paciente solicitou remarcacao.", nullable = true) String motivoCancelamento,
        @Schema(example = "2026-04-29T10:00:00") LocalDateTime dataCriacao
) {
    public static AgendamentoResponse de(Agendamento a) {
        return new AgendamentoResponse(
                a.getId(),
                PacienteResponse.de(a.getPaciente()),
                ProfissionalResponse.de(a.getProfissional()),
                a.getDataHora(),
                a.getTipoAtendimento(),
                a.getStatus(),
                a.getMotivoCancelamento(),
                a.getDataCriacao()
        );
    }
}
