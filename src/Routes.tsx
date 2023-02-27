import { Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp';
import SingIn from './pages/singIn';
import SingUP2 from './pages/singUp/step2/singUpStep2';
import Home from './pages/Home';
import Navbar from './components/Navbar';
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
import PersonalLicenses from 'pages/PersonalLicenses';
import Notifications from 'pages/Notifications';
import ProtectedRoute from 'Routes/ProtectedRoute';
import RegistrationsScreen from 'pages/Registrations';
import Institution from 'pages/Registrations/Pages/Institution';
import ApplicantType from 'pages/Registrations/Pages/ApplicantType';
import Licenses from 'pages/Licenses';
import TaskCenter from 'pages/TaskCenter';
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
import Processes from 'pages/Process';
import { RequirementDocument } from 'pages/Registrations/Pages/Requirements/RequirementDocument';
import { Registrations } from 'components/Registrations/RegistrationBox';
import { Parameterizations } from 'components/Registrations/ParameterizationsBox';
import { Accordion } from 'components/Accordion';
import { ViewPropertyForm } from 'pages/Property/ViewProperty';
import { Dashboard } from 'pages/Dashboards';
import { ProcessMovement } from 'pages/ProcessMovement';
import { Protocol } from 'pages/Protocol';

function Routing() {
  return (
    <Routes>
      <Route path="/singUp" element={<SingUp />} />
      <Route path="/login" element={<SingIn />} />
      <Route path="/singUP2" element={<SingUP2 />} />
      <Route
        path="/redefinir-senha/:uuid/:token"
        element={<RedefinePassword />}
      />
      <Route path="/visao" element={<Visao />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/personal-licenses" element={<PersonalLicenses />} />
          <Route path="/licenses" element={<Licenses />} />
          <Route path="/task-center" element={<TaskCenter />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/cadastros" element={<Cadastros />} />
          <Route
            path="/UsuariosCadastrados"
            element={<UsuariosCadastrados />}
          />
          <Route path="/DetalhesUsuario/:id" element={<DetalhesUsuario />} />
          <Route path="/EditarUsuario/:id" element={<EditarUsuario />} />
          <Route path="/CadastrarUsuario" element={<CadastrarUsuario />} />
          <Route path="/registrations">
            <Route path="" element={<RegistrationsScreen />} />

            <Route path="register" element={<Registrations />} />
            <Route path="parameterizations" element={<Parameterizations />} />

            <Route path="area" element={<Area />} />
            <Route path="document-types" element={<DocumentTypes />} />
            <Route path="document-types/:id" element={<Documents />} />
            <Route path="divisions" element={<Divisions />} />
            <Route path="divisions/:id/groups" element={<Groups />} />
            <Route
              path="divisions/:id/groups/:groupId/activities"
              element={<Activities />}
            />
            <Route
              path="divisions/:id/groups/:groupId/activities/:activityId/documents"
              element={<ActivityDocuments />}
            />
            <Route path="institution" element={<Institution />} />
            <Route path="applicant-type" element={<ApplicantType />} />
            <Route path="license-type" element={<LicenseType />} />
            <Route path="position" element={<Position />} />
            <Route path="role" element={<Role />} />
            <Route path="conditional" element={<ConditionalCategories />} />
            <Route path="conditional/:id" element={<Conditional />} />
            <Route
              path="organization-chart"
              element={<OrganizationChartPage />}
            />
            <Route
              path="conditional/register/:id"
              element={<RegisterConditionals />}
            />
            <Route path="conditional/edit/:id" element={<EditConditionals />} />
            <Route path="recommendation" element={<ListRecommendations />} />
            <Route
              path="recommendation/register"
              element={<RegisterRecommendation />}
            />
            <Route
              path="recommendation/edit/:id"
              element={<EditRecommendation />}
            />
          </Route>

          <Route path="requirements/" element={<ListRequirements />} />
          <Route
            path="requirements/document/:id"
            element={<RequirementDocument />}
          />
          <Route
            path="/properties/:id/licenses"
            element={<PropertyLicenses />}
          />
          <Route
            path="/properties/:id/licenses/register"
            element={<PropertyRegisterLicense />}
          />
          <Route path="/register/property" element={<RegisterProperty />} />
          <Route path="/view/property/:id" element={<ViewPropertyForm />} />
          <Route
            path="/register/property/form"
            element={<RegisterPropertyForm />}
          />
          <Route path="/profile" element={<Profile />} />
          <Route path="/requests" element={<Requests />} />

          <Route path="/process-movement" element={<ProcessMovement />} />
          <Route path="/protocol" element={<Protocol />} />
          <Route path="/processes" element={<Processes />} />
          <Route path="/accordion" element={<Accordion />} />
        </Route>
      </Route>
    </Routes>
  );
}
export default Routing;
