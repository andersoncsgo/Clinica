package com.clinica.agendamentos.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Dados para cancelar um agendamento")
public record CancelamentoRequest(

        @Schema(example = "Paciente solicitou remarcacao.", description = "Motivo do cancelamento", maxLength = 500)
        @NotBlank(message = "Motivo do cancelamento e obrigatorio.")
        @Size(max = 500)
        String motivoCancelamento
) {
}
