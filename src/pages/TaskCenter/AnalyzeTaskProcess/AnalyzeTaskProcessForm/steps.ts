import { IpageCustom } from 'reducers/page';
import { Activity } from '../../../../components/Steps/EditTaskSteps/Activity';
import HolderData from 'components/Steps/PropertySteps/HolderData';
import LegalRepresentative from 'components/Steps/PropertySteps/LegalRepresentative';
import OwnerData from 'components/Steps/PropertySteps/OwnerData';
import PropertyData from 'components/Steps/PropertySteps/PropertyData';
import SpatialData from 'components/Steps/PropertySteps/SpatialData';
import { Bonds } from 'components/Steps/EditTaskSteps/Bonds';
import { Protocol } from 'components/Steps/EditTaskSteps/Protocol';
import { Feedback } from 'components/Steps/EditTaskSteps/Feedback';
import { Inspection } from 'components/Steps/EditTaskSteps/Inspection';

const steps: Array<IpageCustom> = [
  {
    number: 1,
    title: 'Dados da Propriedade',
    Component: PropertyData,
  },
  {
    number: 2,
    title: 'Dados do Proprietário',
    Component: OwnerData,
  },
  {
    number: 3,
    title: 'Detentor',
    Component: HolderData,
  },
  {
    number: 4,
    title: 'Representante Legal',
    Component: LegalRepresentative,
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
    title: 'Parecer',
    Component: Feedback,
  },
  {
    number: 9,
    title: 'Vistoria',
    Component: Inspection,
  },
  {
    number: 10,
    title: 'Minuta',
    Component: Protocol,
  },
];

export default steps;
