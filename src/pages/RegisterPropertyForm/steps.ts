import { IpageCustom } from '../../reducers/page';
import PropertyData from './Steps/PropertyData';
import OwnerData from './Steps/OwnerData';
import LegalRepresentative from './Steps/LegalRepresentative';
import SpatialData from './Steps/SpatialData';
import {
  HolderDataRules,
  LegalRepresentativeRules,
  OwnerDataRules,
  PropertyDataRules,
} from './ValidationRules';
import HolderData from './Steps/HolderData';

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
];

export default steps;
