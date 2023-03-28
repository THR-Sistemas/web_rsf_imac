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
  text: string;
  task: string;
}
