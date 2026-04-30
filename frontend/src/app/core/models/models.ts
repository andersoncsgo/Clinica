export type StatusAgendamento = 'AGENDADO' | 'CANCELADO';
export type TipoAtendimento = 'CONSULTA' | 'RETORNO' | 'EXAME';

export interface Paciente {
  id: number;
  nome: string;
  cpf: string;
  telefone?: string | null;
  email?: string | null;
  dataCadastro: string;
}

export interface PacienteRequest {
  nome: string;
  cpf: string;
  telefone?: string | null;
  email?: string | null;
}

export interface Profissional {
  id: number;
  nome: string;
  especialidade: string;
  crm: string;
}

export interface Agendamento {
  id: number;
  paciente: Paciente;
  profissional: Profissional;
  dataHora: string;
  tipoAtendimento: TipoAtendimento;
  status: StatusAgendamento;
  motivoCancelamento?: string | null;
  dataCriacao: string;
}

export interface AgendamentoRequest {
  pacienteId: number;
  profissionalId: number;
  dataHora: string;
  tipoAtendimento: TipoAtendimento;
}

export interface CancelamentoRequest {
  motivoCancelamento: string;
}

export interface CampoInvalido {
  campo: string;
  mensagem: string;
}

export interface ErroResponse {
  timestamp: string;
  status: number;
  erro: string;
  mensagem: string;
  caminho: string;
  camposInvalidos?: CampoInvalido[] | null;
}

export interface AgendamentoFiltro {
  pacienteId?: number;
  profissionalId?: number;
  status?: StatusAgendamento;
}
