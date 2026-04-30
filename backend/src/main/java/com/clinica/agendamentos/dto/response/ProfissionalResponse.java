package com.clinica.agendamentos.dto.response;

import com.clinica.agendamentos.domain.entity.Profissional;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Profissional cadastrado")
public record ProfissionalResponse(
        @Schema(example = "1") Long id,
        @Schema(example = "Dra. Ana Lima") String nome,
        @Schema(example = "Cardiologia") String especialidade,
        @Schema(example = "CRM-SP-12345") String crm
) {
    public static ProfissionalResponse de(Profissional p) {
        return new ProfissionalResponse(p.getId(), p.getNome(), p.getEspecialidade(), p.getCrm());
    }
}
