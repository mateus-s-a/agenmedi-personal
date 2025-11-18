/*
* Nota para Equipe:
* Implementado um tratamento de erro para o CRM do médico, equivalente de email para Usuario geral
*/
import { ConflictException } from '@nestjs/common';

export class CrmJaExisteError extends ConflictException {
  constructor() {
    super('CRM já cadastrado no sistema.');
  }
}
