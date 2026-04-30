package com.clinica.agendamentos.controller;

import com.clinica.agendamentos.domain.enums.StatusAgendamento;
import com.clinica.agendamentos.dto.request.AgendamentoRequest;
import com.clinica.agendamentos.dto.request.CancelamentoRequest;
import com.clinica.agendamentos.dto.response.AgendamentoResponse;
import com.clinica.agendamentos.dto.response.ErroResponse;
import com.clinica.agendamentos.service.AgendamentoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/agendamentos")
@Tag(name = "Agendamentos")
public class AgendamentoController {

    private final AgendamentoService service;

    public AgendamentoController(AgendamentoService service) {
        this.service = service;
    }

    @PostMapping
    @Operation(
            summary = "Criar agendamento",
            description = """
                    Cria um novo agendamento. O profissional nao pode ter outro agendamento
                    no mesmo horario, e a data/hora informada precisa estar no futuro.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Agendamento criado",
                    content = @Content(schema = @Schema(implementation = AgendamentoResponse.class))),
            @ApiResponse(responseCode = "400", description = "Dados invalidos, conflito de horario ou data no passado",
                    content = @Content(schema = @Schema(implementation = ErroResponse.class))),
            @ApiResponse(responseCode = "404", description = "Paciente ou profissional nao encontrado",
                    content = @Content(schema = @Schema(implementation = ErroResponse.class)))
    })
    public ResponseEntity<AgendamentoResponse> criar(@Valid @RequestBody AgendamentoRequest req) {
        AgendamentoResponse criado = service.criar(req);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(criado.id()).toUri();
        return ResponseEntity.created(location).body(criado);
    }

    @GetMapping
    @Operation(
            summary = "Listar agendamentos",
            description = "Lista todos os agendamentos. Aceita filtros opcionais por paciente, profissional e status."
    )
    @ApiResponse(responseCode = "200", description = "Lista de agendamentos (vazia se nada bater com os filtros)")
    public List<AgendamentoResponse> listar(
            @Parameter(description = "ID do paciente", example = "1")
            @RequestParam(required = false) Long pacienteId,
            @Parameter(description = "ID do profissional", example = "2")
            @RequestParam(required = false) Long profissionalId,
            @Parameter(description = "Status do agendamento", schema = @Schema(allowableValues = {"AGENDADO", "CANCELADO"}))
            @RequestParam(required = false) StatusAgendamento status) {
        return service.listar(pacienteId, profissionalId, status);
    }

    @PatchMapping("/{id}/cancelar")
    @Operation(
            summary = "Cancelar agendamento",
            description = "Cancela um agendamento existente. O motivo do cancelamento e obrigatorio. O registro e mantido com status `CANCELADO`."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Agendamento cancelado",
                    content = @Content(schema = @Schema(implementation = AgendamentoResponse.class))),
            @ApiResponse(responseCode = "400", description = "Motivo invalido ou agendamento ja cancelado",
                    content = @Content(schema = @Schema(implementation = ErroResponse.class))),
            @ApiResponse(responseCode = "404", description = "Agendamento nao encontrado",
                    content = @Content(schema = @Schema(implementation = ErroResponse.class)))
    })
    public AgendamentoResponse cancelar(
            @Parameter(description = "ID do agendamento", example = "1") @PathVariable Long id,
            @Valid @RequestBody CancelamentoRequest req) {
        return service.cancelar(id, req);
    }
}
