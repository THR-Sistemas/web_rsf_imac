import { ProtocolEnum } from 'utils/enums/protocols.enum';

export interface IProtocol {
  id?: string;
  title: string;
  html: string;
  template_type: ProtocolEnum;
}

export interface IAnalyzeProtocol {
  generating_factor: string;
  activity_address: string;
  validity: number;
  validity_type: string;
  licenca: string;
  termo_de_compromisso: string;
  modelo_de_publicacao: string;
  termo_de_encerramento: string;
  condicionante_recomendacao: string;
  task: string;
}
