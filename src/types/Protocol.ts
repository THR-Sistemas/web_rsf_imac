import { ProtocolEnum } from 'utils/enums/protocols.enum';

export interface IProtocol {
  id?: string;
  title: string;
  html: string;
  template_type: ProtocolEnum;
}

export interface IGetAllLicenses {
  id?: string;
  typology: string;
  activity: string;
  status: string;
  status_name: string;
  creation_date: string;
  modified_date: string;
  generating_factor: string;
  activity_address: string;
  validity: number;
  validity_type: string;
  licenca: string;
  termo_de_compromisso: string;
  modelo_de_publicacao: string;
  termo_de_encerramento: string;
  condicionante_recomendacao: string;
  license_number: string;
  signature_date: string;
  license_validity_date: string;
  task: string;
  signed_by: number;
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

export type PersonalLicenseOrderingType =
  | 'signature_date'
  | '-signature_date'
  | 'license_number'
  | '-license_number'
  | 'task__solicitation__typology__code'
  | '-task__solicitation__typology__code'
  | 'task__solicitation__activity__name'
  | '-task__solicitation__activity__name'
  | 'license_validity_date'
  | '-license_validity_date'
  | 'status'
  | '-status';
