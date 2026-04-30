package com.clinica.agendamentos.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import io.swagger.v3.oas.models.tags.Tag;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI clinicaOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Clinica - API de Agendamentos")
                        .description("""
                                API REST para gerenciamento de pacientes, profissionais
                                e agendamentos de uma clinica medica.

                                **Regras de negocio:**
                                - Profissional nao pode ter dois agendamentos no mesmo horario.
                                - Nao e permitido agendar com data/hora no passado.
                                - Cancelamento exige motivo nao vazio.
                                - Ao cancelar, o registro e mantido com status `CANCELADO`.
                                """)
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Equipe Clinica")
                                .email("contato@clinica.local"))
                        .license(new License()
                                .name("MIT")
                                .url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Local")
                ))
                .tags(List.of(
                        new Tag().name("Pacientes").description("Cadastro e consulta de pacientes"),
                        new Tag().name("Profissionais").description("Consulta de profissionais cadastrados"),
                        new Tag().name("Agendamentos").description("Criacao, listagem com filtros e cancelamento de agendamentos")
                ));
    }
}
