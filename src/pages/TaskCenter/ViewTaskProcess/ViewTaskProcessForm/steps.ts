import PropertyData from './Steps/PropertyData';
import OwnerData from './Steps/OwnerData';
import LegalRepresentative from './Steps/LegalRepresentative';
import SpatialData from './Steps/SpatialData';
import {
  LegalRepresentativeRules,
  OwnerDataRules,
  HolderDataRules,
  PropertyDataRules,
} from './ValidationRules';
import HolderData from './Steps/HolderData';
import { IpageCustom } from 'reducers/page';
import { Activity } from './Steps/Activity';
import { Bonds } from './Steps/Bonds';
import { Protocol } from './Steps/Protocol';

const steps: Array<IpageCustom> = [
  {
    number: 1,
    title: 'Dados da Propriedade',
    Component: PropertyData,
    validationsSchema: PropertyDataRules,
  },
  {
    number: 2,
    title: 'Dados do Proprietário',
    Component: OwnerData,
    validationsSchema: OwnerDataRules,
  },
  {
    number: 3,
    title: 'Detentor',
    Component: HolderData,
    validationsSchema: HolderDataRules,
  },
  {
    number: 4,
    title: 'Representante Legal',
    Component: LegalRepresentative,
    validationsSchema: LegalRepresentativeRules,
  },
  {
    number: 5,
    title: 'Dados Espaciais',
    Component: SpatialData,
  },
  {
    number: 6,
    title: 'Enquadramento da atividade',
    Component: Activity,
  },
  {
    number: 7,
    title: 'Vínculos',
    Component: Bonds,
  },
  {
    number: 8,
    title: 'Minuta',
    Component: Protocol,
  },
];

export default steps;
