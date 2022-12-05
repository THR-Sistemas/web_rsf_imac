import { IpageCustom } from '../../reducers/page';
import PropertyInfo from './Steps/PropertyData';
import OwnerInfo from './Steps/OwnerData';
import LegalRepresentative from './Steps/LegalRepresentative';
import SpatialData from './Steps/SpatialData';
import {
  LegalRepresentativeRules,
  OwnerDataRules,
  PropertyDataRules,
} from './ValidationRules';

const steps: Array<IpageCustom> = [
  {
    number: 1,
    title: 'Dados do Propriedade',
    Component: PropertyInfo,
    validationsSchema: PropertyDataRules,
  },
  {
    number: 2,
    title: 'Dados do Proprietário',
    Component: OwnerInfo,
    validationsSchema: OwnerDataRules,
  },
  {
    number: 3,
    title: 'Representante Legal',
    Component: LegalRepresentative,
    validationsSchema: LegalRepresentativeRules,
  },
  {
    number: 4,
    title: 'Dados Espaciais',
    Component: SpatialData,
  },
];

export default steps;
