package com.clinica.agendamentos.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Schema(description = "Dados para cadastro de paciente")
public record PacienteRequest(

        @Schema(example = "Maria Souza", description = "Nome completo do paciente", maxLength = 150)
        @NotBlank(message = "Nome e obrigatorio.")
        @Size(max = 150)
        String nome,

        @Schema(example = "12345678901", description = "CPF (11 digitos ou no formato 000.000.000-00)")
        @NotBlank(message = "CPF e obrigatorio.")
        @Pattern(
                regexp = "\\d{11}|\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}",
                message = "CPF deve ter 11 digitos ou estar no formato 000.000.000-00."
        )
        String cpf,

        @Schema(example = "11988887777", description = "Telefone com DDD", maxLength = 20)
        @Size(max = 20)
        String telefone,

        @Schema(example = "maria.souza@email.com", description = "E-mail do paciente", maxLength = 150)
        @Email(message = "Email invalido.")
        @Size(max = 150)
        String email
) {
}
