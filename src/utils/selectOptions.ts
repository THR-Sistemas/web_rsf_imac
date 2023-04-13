import {
  ConditionalCategoryOrderingType,
  ConditionalOrderingType,
} from 'types/Conditional';
import { NotificationOrderingType } from 'types/Notification';
import { PropertyOrderingType } from 'types/Properties';
import { PersonalLicenseOrderingType } from 'types/Protocol';
import { RecommendationOrderingType } from 'types/Recommendation';
import { ISelectOption } from 'types/Select';
import { SolicitationStatusOrderingType } from 'types/Task';
import { TaskOrderingType } from 'types/Task';
import { UserOrderingType } from 'types/User';

export const ConditionalOrderingOptions: ISelectOption<ConditionalOrderingType>[] =
  [
    { value: 'file', label: 'Texto - Crescente' },
    { value: '-file', label: 'Texto - Decrescente' },
    { value: 'code', label: 'Código - Crescente' },
    { value: '-code', label: 'Código - Decrescente' },
    { value: 'type', label: 'Tipo de Prazo - Crescente' },
    { value: '-type', label: 'Tipo de Prazo - Decrescente' },
    { value: 'deadline', label: 'Prazo - Crescente' },
    { value: '-deadline', label: 'Prazo - Decrescente' },
    { value: 'frequency', label: 'Frequência - Crescente' },
    { value: '-frequency', label: 'Frequência - Decrescente' },
    { value: 'category', label: 'Categoria - Crescente' },
    { value: '-category', label: 'Categoria - Decrescente' },
  ];

export const ConditionalCategoryOrderingOptions: ISelectOption<ConditionalCategoryOrderingType>[] =
  [
    { value: 'name', label: 'Nome - Crescente' },
    { value: '-name', label: 'Nome - Decrescente' },
    { value: 'active', label: 'Ativo - Crescente' },
    { value: '-active', label: 'Ativo - Decrescente' },
  ];

export const RecommendationOrderingOptions: ISelectOption<RecommendationOrderingType>[] =
  [
    { value: 'file', label: 'Requerimento - Crescente' },
    { value: '-file', label: 'Requerimento - Decrescente' },
    { value: 'active', label: 'Ativo - Crescente' },
    { value: '-active', label: 'Ativo - Decrescente' },
  ];

export const TasksOrderingOptions: ISelectOption<TaskOrderingType>[] = [
  { value: 'code', label: 'Número do Processo - Crescente' },
  { value: '-code', label: 'Número do Processo - Decrescente' },
  { value: 'process', label: 'Processo - Crescente' },
  { value: '-process', label: 'Processo - Decrescente' },
  { value: 'status', label: 'Status - Crescente' },
  { value: '-status', label: 'Status - Decrescente' },
  { value: 'organization_unit__name', label: 'Origem - Crescente' },
  { value: '-organization_unit__name', label: 'Origem - Decrescente' },
  { value: 'dispatch', label: 'Despacho - Crescente' },
  { value: '-dispatch', label: 'Despacho - Decrescente' },
  { value: 'creation_date', label: 'Data - Crescente' },
  { value: '-creation_date', label: 'Data - Decrescente' },
];

export const SolicitationOrderingOptions: ISelectOption<TaskOrderingType>[] = [
  { value: 'creation_date', label: 'Data da solicitação - Crescente' },
  { value: '-creation_date', label: 'Data da solicitação - Decrescente' },
  { value: 'code', label: 'Número do processo - Crescente' },
  { value: '-code', label: 'Número do processo - Decrescente' },
  { value: 'process', label: 'Processo - Crescente' },
  { value: '-process', label: 'Processo - Decrescente' },
  { value: 'status', label: 'Status - Crescente' },
  { value: '-status', label: 'Status - Decrescente' },
];

export const TasksStatusOrderingOptions: ISelectOption<SolicitationStatusOrderingType>[] =
  [
    { value: 'processo_aberto', label: 'Processo Aberto' },
    {
      value: 'aguardando_analise_tecnica',
      label: 'Aguardando Análise Técnica',
    },
    { value: 'aguardando_ajustes', label: 'Aguardando Ajustes' },
    { value: 'aguardado_aprovacao', label: 'Aguardando Aprovação' },
    { value: 'em_revisao', label: 'Em Revisão' },
    { value: 'aguardando_minuta', label: 'Aguardando Minuta' },
    {
      value: 'aguardando_analise_minuta',
      label: 'Aguardando Análise da Minuta',
    },
    {
      value: 'aguardando_revisao_minuta',
      label: 'Aguardando Revisão da Minuta',
    },
    {
      value: 'aguardando_aprovacao_minuta',
      label: 'Aguardando Aprovação da Minuta',
    },
    {
      value: 'aguardando_assinatura_eletronica',
      label: 'Aguardando Assinatura Eletônica',
    },
    { value: 'licenca_emitida', label: 'Licença Emitida' },
  ];

export const UsersOrderingOptions: ISelectOption<UserOrderingType>[] = [
  { value: 'date_joined', label: 'Mais Antigo' },
  { value: '-date_joined', label: 'Mais Recente' },
  { value: 'name', label: 'Nome - Crescente' },
  { value: '-name', label: 'Nome - Decrescente' },
  { value: 'username', label: 'CPF - Crescente' },
  { value: '-username', label: 'CPF - Decrescente' },
  { value: 'institution__corporate_name', label: 'Instituição - Crescente' },
  { value: '-institution__corporate_name', label: 'Instituição - Decrescente' },
  {
    value:
      'user_organization_units__organization_unit__institution__corporate_name',
    label: 'Unid. Organizacional - Crescente',
  },
  {
    value:
      '-user_organization_units__organization_unit__institution__corporate_name',
    label: 'Unid. Organizacional - Decrescente',
  },
];

export const PropertiesOrderingOptions: ISelectOption<PropertyOrderingType>[] =
  [
    { value: 'creation_date', label: 'Data de registro - Crescente' },
    { value: '-creation_date', label: 'Data de registro - Decrescente' },
    { value: 'register_number', label: 'CAR/CAE - Crescente' },
    { value: '-register_number', label: 'CAR/CAE - Decrescente' },
    { value: 'name', label: 'Nome - Crescente' },
    { value: '-name', label: 'Nome - Decrescente' },
    { value: 'type', label: 'Tipo - Crescente' },
    { value: '-type', label: 'Tipo - Decrescente' },
    { value: 'city', label: 'Cidade - Crescente' },
    { value: '-city', label: 'Cidade - Decrescente' },
  ];

export const PersonalLicensesOrderingOptions: ISelectOption<PersonalLicenseOrderingType>[] =
  [
    { value: 'signature_date', label: 'Data da emissão - Crescente' },
    { value: '-signature_date', label: 'Data da emissão - Decrescente' },
    { value: 'license_number', label: 'Número do Processo - Crescente' },
    { value: '-license_number', label: 'Número do Processo - Decrescente' },
    {
      value: 'task__solicitation__typology__code',
      label: 'Tipologia da Licença - Crescente',
    },
    {
      value: '-task__solicitation__typology__code',
      label: 'Tipologia da Licença - Decrescente',
    },
    {
      value: 'task__solicitation__activity__name',
      label: 'Atividade - Crescente',
    },
    {
      value: '-task__solicitation__activity__name',
      label: 'Atividade - Decrescente',
    },
    { value: 'license_validity_date', label: 'Data de vencimento - Crescente' },
    {
      value: '-license_validity_date',
      label: 'Data de vencimento - Decrescente',
    },
    { value: 'license_validity_date', label: 'Status - Crescente' },
    { value: '-license_validity_date', label: 'Status - Decrescente' },
  ];

export const NotificationsOrderingOptions: ISelectOption<NotificationOrderingType>[] =
  [
    { value: 'created_date', label: 'Data - Crescente' },
    { value: '-created_date', label: 'Data - Decrescente' },
    { value: 'header', label: 'Título - Crescente' },
    { value: '-header', label: 'Título - Decrescente' },
    { value: 'user', label: 'Autor - Crescente' },
    { value: '-user', label: 'Autor - Decrescente' },
    { value: 'read', label: 'Status - Crescente' },
    { value: '-read', label: 'Status - Decrescente' },
  ];
