package com.clinica.agendamentos.dto.request;

import com.clinica.agendamentos.domain.enums.TipoAtendimento;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

@Schema(description = "Dados para criar um agendamento")
public record AgendamentoRequest(

        @Schema(example = "1", description = "ID do paciente")
        @NotNull(message = "Paciente e obrigatorio.")
        Long pacienteId,

        @Schema(example = "2", description = "ID do profissional")
        @NotNull(message = "Profissional e obrigatorio.")
        Long profissionalId,

        @Schema(example = "2026-12-31T10:30:00", description = "Data e hora futuras do atendimento (ISO local)")
        @NotNull(message = "Data/hora e obrigatoria.")
        LocalDateTime dataHora,

        @Schema(example = "CONSULTA", description = "Tipo do atendimento", allowableValues = {"CONSULTA", "RETORNO", "EXAME"})
        @NotNull(message = "Tipo de atendimento e obrigatorio.")
        TipoAtendimento tipoAtendimento
) {
}
