import { ProtocolEnum } from 'utils/enums/protocols.enum';

export interface IProtocol {
  title: string;
  html: string;
  template_type: ProtocolEnum;
}
