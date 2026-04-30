package com.clinica.agendamentos.exception;

public class ConflitoHorarioException extends RegraNegocioException {

    public ConflitoHorarioException() {
        super("O profissional ja possui um agendamento neste horario.");
    }
}
