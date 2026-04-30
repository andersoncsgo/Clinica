package com.clinica.agendamentos.dto.response;

import com.clinica.agendamentos.domain.entity.Paciente;
import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDateTime;

@Schema(description = "Paciente cadastrado")
public record PacienteResponse(
        @Schema(example = "1") Long id,
        @Schema(example = "Maria Souza") String nome,
        @Schema(example = "12345678901") String cpf,
        @Schema(example = "11988887777") String telefone,
        @Schema(example = "maria.souza@email.com") String email,
        @Schema(example = "2026-04-29T10:00:00") LocalDateTime dataCadastro
) {
    public static PacienteResponse de(Paciente p) {
        return new PacienteResponse(
                p.getId(), p.getNome(), p.getCpf(), p.getTelefone(), p.getEmail(), p.getDataCadastro());
    }
}
