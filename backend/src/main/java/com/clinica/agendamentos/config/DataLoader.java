package com.clinica.agendamentos.config;

import com.clinica.agendamentos.domain.entity.Paciente;
import com.clinica.agendamentos.domain.entity.Profissional;
import com.clinica.agendamentos.repository.PacienteRepository;
import com.clinica.agendamentos.repository.ProfissionalRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final PacienteRepository pacientes;
    private final ProfissionalRepository profissionais;

    public DataLoader(PacienteRepository pacientes, ProfissionalRepository profissionais) {
        this.pacientes = pacientes;
        this.profissionais = profissionais;
    }

    @Override
    public void run(String... args) {
        if (pacientes.count() == 0) {
            Paciente maria = new Paciente();
            maria.setNome("Maria Souza");
            maria.setCpf("12345678901");
            maria.setTelefone("11988887777");
            maria.setEmail("maria.souza@email.com");
            pacientes.save(maria);

            Paciente joao = new Paciente();
            joao.setNome("Joao da Silva");
            joao.setCpf("98765432100");
            joao.setTelefone("11977776666");
            joao.setEmail("joao.silva@email.com");
            pacientes.save(joao);
        }

        if (profissionais.count() == 0) {
            Profissional ana = new Profissional();
            ana.setNome("Dra. Ana Lima");
            ana.setEspecialidade("Cardiologia");
            ana.setCrm("CRM-SP-12345");
            profissionais.save(ana);

            Profissional carlos = new Profissional();
            carlos.setNome("Dr. Carlos Mendes");
            carlos.setEspecialidade("Clinica Geral");
            carlos.setCrm("CRM-SP-67890");
            profissionais.save(carlos);
        }
    }
}
