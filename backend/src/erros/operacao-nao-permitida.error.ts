import { HttpException, HttpStatus } from "@nestjs/common";

export class OperacaoNaoPermitidaError extends HttpException {
  constructor(message: string = 'Operação não permitida.') {
    super(message, HttpStatus.FORBIDDEN);
  }
}
