import { HttpErrorResponse } from '@angular/common/http';
import { ErroResponse } from '../models/models';

/**
 * Extrai uma mensagem amigavel do erro retornado pelo backend.
 * Funciona com ErroResponse padronizado e com falhas de rede.
 */
export function extrairMensagemErro(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'Nao foi possivel conectar a API. Verifique se o backend esta rodando.';
    }
    const corpo = err.error as ErroResponse | string | null;
    if (corpo && typeof corpo === 'object') {
      if (corpo.camposInvalidos && corpo.camposInvalidos.length > 0) {
        const campos = corpo.camposInvalidos
          .map(c => `${c.campo}: ${c.mensagem}`)
          .join('; ');
        return `${corpo.mensagem} (${campos})`;
      }
      if (corpo.mensagem) {
        return corpo.mensagem;
      }
    }
    if (typeof corpo === 'string' && corpo.trim().length > 0) {
      return corpo;
    }
    return `Erro ${err.status}: ${err.statusText || 'desconhecido'}.`;
  }
  return 'Ocorreu um erro inesperado.';
}
