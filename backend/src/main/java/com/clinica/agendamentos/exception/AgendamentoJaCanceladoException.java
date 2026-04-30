package com.clinica.agendamentos.exception;

public class AgendamentoJaCanceladoException extends RegraNegocioException {

    public AgendamentoJaCanceladoException() {
        super("Este agendamento ja esta cancelado.");
    }
}
