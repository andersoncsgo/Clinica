package com.clinica.agendamentos.exception;

public class AgendamentoNoPassadoException extends RegraNegocioException {

    public AgendamentoNoPassadoException() {
        super("Nao e permitido agendar com data/hora no passado.");
    }
}
