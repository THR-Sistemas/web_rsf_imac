import { IpageCustom } from '../../reducers/page';
import SpatialData from '../../components/Steps/PropertySteps/SpatialData';
import {
  LegalRepresentativeRules,
  OwnerDataRules,
  HolderDataRules,
  PropertyDataRules,
} from './ValidationRules';
import HolderData from 'components/Steps/PropertySteps/HolderData';
import LegalRepresentative from 'components/Steps/PropertySteps/LegalRepresentative';
import OwnerData from 'components/Steps/PropertySteps/OwnerData';
import PropertyData from 'components/Steps/PropertySteps/PropertyData';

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
