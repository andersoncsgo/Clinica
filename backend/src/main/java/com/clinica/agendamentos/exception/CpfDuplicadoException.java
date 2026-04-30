package com.clinica.agendamentos.exception;

public class CpfDuplicadoException extends RegraNegocioException {

    public CpfDuplicadoException(String cpf) {
        super("Ja existe um paciente cadastrado com o CPF " + cpf + ".");
    }
}
