package com.clinica.agendamentos.service;

import com.clinica.agendamentos.domain.entity.Agendamento;
import com.clinica.agendamentos.domain.entity.Paciente;
import com.clinica.agendamentos.domain.entity.Profissional;
import com.clinica.agendamentos.domain.enums.StatusAgendamento;
import com.clinica.agendamentos.domain.enums.TipoAtendimento;
import com.clinica.agendamentos.dto.request.AgendamentoRequest;
import com.clinica.agendamentos.dto.response.AgendamentoResponse;
import com.clinica.agendamentos.exception.AgendamentoNoPassadoException;
import com.clinica.agendamentos.exception.ConflitoHorarioException;
import com.clinica.agendamentos.repository.AgendamentoRepository;
import com.clinica.agendamentos.repository.PacienteRepository;
import com.clinica.agendamentos.repository.ProfissionalRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Clock;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AgendamentoServiceTest {

    private static final ZoneId ZONE = ZoneId.of("America/Sao_Paulo");
    private static final LocalDateTime AGORA = LocalDateTime.of(2026, 4, 29, 10, 0);

    @Mock private AgendamentoRepository agendamentos;
    @Mock private PacienteRepository pacientes;
    @Mock private ProfissionalRepository profissionais;

    private AgendamentoService service;
    private Paciente paciente;
    private Profissional profissional;

    @BeforeEach
    void setUp() {
        Clock clock = Clock.fixed(AGORA.atZone(ZONE).toInstant(), ZONE);
        service = new AgendamentoService(agendamentos, pacientes, profissionais, clock);

        paciente = new Paciente();
        paciente.setId(1L);
        paciente.setNome("Maria Souza");
        paciente.setCpf("12345678901");

        profissional = new Profissional();
        profissional.setId(10L);
        profissional.setNome("Dra. Ana Lima");
        profissional.setEspecialidade("Cardiologia");
        profissional.setCrm("CRM-SP-12345");
    }

    @Test
    void criaAgendamentoValido() {
        LocalDateTime futuro = AGORA.plusDays(1);
        AgendamentoRequest req = new AgendamentoRequest(1L, 10L, futuro, TipoAtendimento.CONSULTA);

        when(pacientes.findById(1L)).thenReturn(Optional.of(paciente));
        when(profissionais.findById(10L)).thenReturn(Optional.of(profissional));
        when(agendamentos.existsByProfissionalIdAndDataHoraAndStatus(10L, futuro, StatusAgendamento.AGENDADO))
                .thenReturn(false);
        when(agendamentos.save(any(Agendamento.class))).thenAnswer(inv -> {
            Agendamento a = inv.getArgument(0);
            a.setId(99L);
            a.setDataCriacao(AGORA);
            return a;
        });

        AgendamentoResponse resp = service.criar(req);

        assertThat(resp.id()).isEqualTo(99L);
        assertThat(resp.status()).isEqualTo(StatusAgendamento.AGENDADO);
        assertThat(resp.dataHora()).isEqualTo(futuro);
        assertThat(resp.tipoAtendimento()).isEqualTo(TipoAtendimento.CONSULTA);
    }

    @Test
    void recusaAgendamentoNoPassado() {
        AgendamentoRequest req = new AgendamentoRequest(
                1L, 10L, AGORA.minusMinutes(1), TipoAtendimento.CONSULTA);

        assertThatThrownBy(() -> service.criar(req))
                .isInstanceOf(AgendamentoNoPassadoException.class);

        verify(pacientes, never()).findById(anyLong());
        verify(agendamentos, never()).save(any());
    }

    @Test
    void recusaConflitoDeHorario() {
        LocalDateTime futuro = AGORA.plusDays(1);
        AgendamentoRequest req = new AgendamentoRequest(1L, 10L, futuro, TipoAtendimento.CONSULTA);

        when(pacientes.findById(1L)).thenReturn(Optional.of(paciente));
        when(profissionais.findById(10L)).thenReturn(Optional.of(profissional));
        when(agendamentos.existsByProfissionalIdAndDataHoraAndStatus(10L, futuro, StatusAgendamento.AGENDADO))
                .thenReturn(true);

        assertThatThrownBy(() -> service.criar(req))
                .isInstanceOf(ConflitoHorarioException.class);

        verify(agendamentos, never()).save(any());
    }
}
