package com.clinica.agendamentos.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDateTime;
import java.util.List;

@Schema(description = "Resposta padronizada de erro")
public record ErroResponse(
        @Schema(example = "2026-04-30T13:35:18.109") LocalDateTime timestamp,
        @Schema(example = "400") int status,
        @Schema(example = "Regra de negocio violada") String erro,
        @Schema(example = "O profissional ja possui um agendamento neste horario.") String mensagem,
        @Schema(example = "/api/agendamentos") String caminho,
        List<CampoInvalido> camposInvalidos
) {
    public ErroResponse(int status, String erro, String mensagem, String caminho) {
        this(LocalDateTime.now(), status, erro, mensagem, caminho, null);
    }

    public ErroResponse(int status, String erro, String mensagem, String caminho, List<CampoInvalido> campos) {
        this(LocalDateTime.now(), status, erro, mensagem, caminho, campos);
    }

    @Schema(description = "Campo invalido em validacao do Bean Validation")
    public record CampoInvalido(
            @Schema(example = "cpf") String campo,
            @Schema(example = "CPF deve ter 11 digitos ou estar no formato 000.000.000-00.") String mensagem
    ) {}
}
