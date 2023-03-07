import { IOrganizationUnit } from './OrganizationUnit';
import { IPropertiesProcess } from './Properties';
import { ISolicitation } from './Solicitation';

export interface IMovements {
  id: string;
  creation_date: string;
  modified_date: string;
  days: number;
  organization_unit_in: string;
  organization_unit_to: string;
  task: string;
}

export interface ITask {
  id: string;
  creation_date?: string;
  modified_date?: string;
  code: number;
  status: string;
  process: string;
  dispatch: string;
  property: IPropertiesProcess;
  organization_unit: IOrganizationUnit;
  solicitation: ISolicitation;

  time_process: string;
  time_total: string;
  movements: IMovements[];
}

export type TaskOrderingType =
  | 'code'
  | '-code'
  | 'process'
  | '-process'
  | 'status'
  | '-status'
  | 'organization_unit__name'
  | '-organization_unit__name'
  | 'dispatch'
  | '-dispatch'
  | 'creation_date'
  | '-creation_date'
  | 'time_process'
  | '-time_process'
  | 'time_total'
  | '-time_total';

export type SolicitationStatusOrderingType =
  | 'processo_aberto'
  | 'aguardando_analise_técnica'
  | 'aguardando_ajjustes'
  | 'aguardado_aprovacao'
  | 'em_revisao'
  | 'aguardando_minuta'
  | 'aguardando_analise_minuta'
  | 'aguardando_revisao_minuta'
  | 'aguardando_aprovacao_minuta'
  | 'aguardando_assinatura_eletronica'
  | 'licenca_emitida';
