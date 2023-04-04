import { Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp';
import SingIn from './pages/singIn';
import SingUP2 from './pages/singUp/step2/singUpStep2';
import Home from './pages/Home';
import { Navbar } from './components/Navbar';
import { PublicNavbar } from 'components/PublicNavbar';
import Properties from './pages/Properties';
import RegisterProperty from './pages/Property/RegisterProperty';
import RegisterPropertyForm from './pages/RegisterPropertyForm';
import Cadastros from './pages/Cadastros';
import DetalhesUsuario from './pages/DetalhesDeUsuario';
import EditarUsuario from './pages/DetalhesDeUsuario/EditarUsuario';
import CadastrarUsuario from './pages/DetalhesDeUsuario/CadastrarUsuario';
import UsuariosCadastrados from './pages/UsuariosCadastrados';
import Profile from './pages/Profile';
import Visao from './pages/Vision';
import PropertyLicenses from './pages/PropertyLicenses';
import PropertyRegisterLicense from './pages/PropertyRegisterLicense';
import { PersonalLicenses } from 'pages/PersonalLicenses';
import Notifications from 'pages/Notifications';
import ProtectedRoute from 'Routes/ProtectedRoute';
import RegistrationsScreen from 'pages/Registrations';
import Institution from 'pages/Registrations/Pages/Institution';
import ApplicantType from 'pages/Registrations/Pages/ApplicantType';
import Licenses from 'pages/Licenses';
import { TaskCenter } from 'pages/TaskCenter';
import LicenseType from 'pages/Registrations/Pages/LicenseType';
import DocumentTypes from 'pages/Registrations/Pages/DocumentTypes';
import Documents from 'pages/Registrations/Pages/Documents';
import Area from 'pages/Registrations/Pages/Area';
import Divisions from 'pages/Registrations/Pages/Divisions';
import Groups from 'pages/Registrations/Pages/Groups';
import Activities from 'pages/Registrations/Pages/Activities';
import ActivityDocuments from 'pages/Registrations/Pages/ActivityDocuments';
import RedefinePassword from 'pages/RedefinePassword';
import Position from 'pages/Registrations/Pages/Positions';
import Role from 'pages/Registrations/Pages/Roles';
import OrganizationChartPage from 'pages/OrganizationChart';
import { ConditionalCategories } from 'pages/Registrations/Pages/Conditional/ConditionalCategoriesList';
import { Conditional } from 'pages/Registrations/Pages/Conditional/ConditionalList';
import RegisterConditionals from 'pages/Registrations/Pages/Conditional/RegisterConditional';
import EditConditionals from 'pages/Registrations/Pages/Conditional/EditConditional';
import RegisterRecommendation from 'pages/Registrations/Pages/Recommendations/RegisterRecommendation';
import { EditRecommendation } from 'pages/Registrations/Pages/Recommendations/EditRecommendation';
import { ListRecommendations } from 'pages/Registrations/Pages/Recommendations/ListRecommendations';
import { ListRequirements } from 'pages/Registrations/Pages/Requirements/ListRequirements';
import Requests from 'pages/Requests';
import Processes from 'pages/Processes';
import { RequirementDocument } from 'pages/Registrations/Pages/Requirements/RequirementDocument';
import { Registrations } from 'components/Registrations/RegistrationBox';
import { Parameterizations } from 'components/Registrations/ParameterizationsBox';
import { AttendantMovement } from 'pages/AttendantMovement';
import { ViewPropertyForm } from 'pages/Property/ViewProperty';
import { Dashboard } from 'pages/Dashboards';
import { ROUTES } from 'utils/routes';
import { ViewTaskProcess } from 'pages/TaskCenter/ViewTaskProcess';
import { ProcessMovementQRCode } from 'pages/ProcessMovementQRCode';
import { ProtocolPdf } from 'pages/ProtocolPdf';
import RegisterDispatch from 'pages/TaskCenter/RegisterDispatch';
import { ProtocolCategories } from 'pages/Registrations/Pages/Protocols/ProtocolCategoriesList';
import { RegisterLicense } from 'pages/Registrations/Pages/Protocols/License';
import { RegisterPublicationTemplate } from 'pages/Registrations/Pages/Protocols/PublicationTemplate';
import { RegisterCommitmentTerm } from 'pages/Registrations/Pages/Protocols/CommitmentTerm';
import { RegisterClosureTerm } from 'pages/Registrations/Pages/Protocols/ClosureTerm';
import { AnalyzeTaskProcess } from 'pages/TaskCenter/AnalyzeTaskProcess';
import ReturnProcess from 'pages/TaskCenter/ReturnProcess';
import { EditPropertyForm } from 'pages/Property/EditProperty';
import { LicensePdf } from 'pages/LicensePdf';

function Routing() {
  return (
    <Routes>
      <Route path={ROUTES.singUp} element={<SingUp />} />
      <Route path={ROUTES.login} element={<SingIn />} />
      <Route path={ROUTES.singUp2} element={<SingUP2 />} />
      <Route
        path={ROUTES.redefinePassword(':uuid', ':token')}
        element={<RedefinePassword />}
      />

      <Route element={<PublicNavbar />}>
        <Route
          path={ROUTES.processMovementQRCode(':id')}
          element={<ProcessMovementQRCode />}
        />

        <Route path={ROUTES.licensePdf(':id')} element={<LicensePdf />} />
      </Route>

      <Route path={ROUTES.visao} element={<Visao />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Navbar />}>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.dashboard} element={<Dashboard />} />
          <Route path={ROUTES.properties} element={<Properties />} />
          <Route
            path={ROUTES.personalLicenses}
            element={<PersonalLicenses />}
          />
          <Route path={ROUTES.licenses} element={<Licenses />} />
          <Route path="/task">
            <Route path={ROUTES.taskCenter} element={<TaskCenter />} />
            <Route
              path={ROUTES.viewTaskProcess(':id')}
              element={<ViewTaskProcess />}
            />
            <Route
              path={ROUTES.analyzeTaskProcess(':id')}
              element={<AnalyzeTaskProcess />}
            />
            <Route
              path={ROUTES.dispatch(':id')}
              element={<RegisterDispatch />}
            />

            <Route
              path={ROUTES.returnProcess(':id')}
              element={<ReturnProcess />}
            />
          </Route>
          <Route path={ROUTES.notifications} element={<Notifications />} />
          <Route path={ROUTES.cadastros} element={<Cadastros />} />
          <Route
            path={ROUTES.usuariosCadastrados}
            element={<UsuariosCadastrados />}
          />
          <Route
            path={ROUTES.detalhesUsuario(':id')}
            element={<DetalhesUsuario />}
          />
          <Route
            path={ROUTES.editarUsuario(':id')}
            element={<EditarUsuario />}
          />
          <Route
            path={ROUTES.cadastrarUsuario}
            element={<CadastrarUsuario />}
          />
          <Route path="/registrations">
            <Route
              path={ROUTES.registrationsScreen}
              element={<RegistrationsScreen />}
            />

            <Route path={ROUTES.register} element={<Registrations />} />
            <Route
              path={ROUTES.parameterizations}
              element={<Parameterizations />}
            />

            <Route path={ROUTES.area} element={<Area />} />
            <Route path={ROUTES.documentTypes} element={<DocumentTypes />} />
            <Route path={ROUTES.documents(':id')} element={<Documents />} />
            <Route path={ROUTES.divisions} element={<Divisions />} />
            <Route path={ROUTES.divisionsGroups(':id')} element={<Groups />} />
            <Route
              path={ROUTES.divisionsGroupActivities(':id', ':groupId')}
              element={<Activities />}
            />
            <Route
              path={ROUTES.divisionsGroupActivitiesDocuments(
                ':id',
                ':groupId',
                ':activityId',
              )}
              element={<ActivityDocuments />}
            />
            <Route path={ROUTES.institution} element={<Institution />} />
            <Route path={ROUTES.applicantType} element={<ApplicantType />} />
            <Route path={ROUTES.licenseType} element={<LicenseType />} />
            <Route path={ROUTES.position} element={<Position />} />
            <Route path={ROUTES.role} element={<Role />} />
            <Route
              path={ROUTES.conditionalCategories}
              element={<ConditionalCategories />}
            />
            <Route path={ROUTES.conditional(':id')} element={<Conditional />} />
            <Route
              path={ROUTES.organizationChart}
              element={<OrganizationChartPage />}
            />
            <Route
              path={ROUTES.registerConditionals(':id')}
              element={<RegisterConditionals />}
            />
            <Route
              path={ROUTES.editConditionals(':id')}
              element={<EditConditionals />}
            />
            <Route
              path={ROUTES.recommendation}
              element={<ListRecommendations />}
            />
            <Route
              path={ROUTES.registerRecommendation}
              element={<RegisterRecommendation />}
            />
            <Route
              path={ROUTES.editRecommendation(':id')}
              element={<EditRecommendation />}
            />
            <Route
              path={ROUTES.protocolCategories}
              element={<ProtocolCategories />}
            />
            <Route path={ROUTES.license} element={<RegisterLicense />} />
            <Route
              path={ROUTES.publicationTemplate}
              element={<RegisterPublicationTemplate />}
            />
            <Route
              path={ROUTES.commitmentTerm}
              element={<RegisterCommitmentTerm />}
            />
            <Route
              path={ROUTES.closureTerm}
              element={<RegisterClosureTerm />}
            />
          </Route>

          <Route path={ROUTES.requirements} element={<ListRequirements />} />
          <Route
            path={ROUTES.requirementDocument(':id')}
            element={<RequirementDocument />}
          />
          <Route
            path={ROUTES.propertyLicenses(':id')}
            element={<PropertyLicenses />}
          />
          <Route
            path={ROUTES.propertyRegisterLicense(':id')}
            element={<PropertyRegisterLicense />}
          />
          <Route
            path={ROUTES.registerProperty}
            element={<RegisterProperty />}
          />
          <Route
            path={ROUTES.viewPropertyForm(':id')}
            element={<ViewPropertyForm />}
          />
          <Route
            path={ROUTES.editPropertyForm(':id')}
            element={<EditPropertyForm />}
          />
          <Route
            path={ROUTES.registerPropertyForm}
            element={<RegisterPropertyForm />}
          />

          <Route path={ROUTES.profile} element={<Profile />} />
          <Route path={ROUTES.requests} element={<Requests />} />

          <Route path={ROUTES.processes} element={<Processes />} />
          <Route
            path={ROUTES.userProcessMovement(':id')}
            element={<AttendantMovement />}
          />

          <Route
            path={ROUTES.protocolPdf(':id', ':propertyId')}
            element={<ProtocolPdf />}
          />
        </Route>
      </Route>
    </Routes>
  );
}
export default Routing;
