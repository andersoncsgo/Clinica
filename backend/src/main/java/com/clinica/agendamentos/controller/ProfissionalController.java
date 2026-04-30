package com.clinica.agendamentos.controller;

import com.clinica.agendamentos.dto.response.ProfissionalResponse;
import com.clinica.agendamentos.service.ProfissionalService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/profissionais")
@Tag(name = "Profissionais")
public class ProfissionalController {

    private final ProfissionalService service;

    public ProfissionalController(ProfissionalService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(
            summary = "Listar profissionais",
            description = "Retorna todos os profissionais cadastrados na clinica."
    )
    @ApiResponse(responseCode = "200", description = "Lista de profissionais")
    public List<ProfissionalResponse> listar() {
        return service.listar();
    }
}
