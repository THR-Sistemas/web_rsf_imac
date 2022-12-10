import { Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp';
import SingIn from './pages/singIn';
import SingUP2 from './pages/singUp/step2/singUpStep2';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Properties from './pages/Properties';
import RegisterProperty from './pages/RegisterProperty';
import RegisterPropertyForm from './pages/RegisterPropertyForm';
import Profile from './pages/Profile';
import Visao from './pages/Vision';
import PropertyLicenses from './pages/PropertyLicenses';
import PropertyRegisterLicense from './pages/PropertyRegisterLicense';
import PersonalLicenses from 'pages/PersonalLicenses';
import Notifications from 'pages/Notifications';
import ProtectedRoute from 'Routes/ProtectedRoute';
import Registrations from 'pages/Registrations';
import Instituition from 'pages/Registrations/SubPages/Instituition';
import Licenses from 'pages/Licenses';
import TaskCenter from 'pages/TaskCenter';

function Routing() {
  return (
    <Routes>
      <Route path="/singUp" element={<SingUp />} />
      <Route path="/login" element={<SingIn />} />
      <Route path="/singUP2" element={<SingUP2 />} />
      <Route path="/visao" element={<Visao />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/personal-licenses" element={<PersonalLicenses />} />
          <Route path="/licenses" element={<Licenses />} />
          <Route path="/task-center" element={<TaskCenter />} />
          <Route path="/notifications" element={<Notifications />} />

          <Route path="/registrations">
            <Route path="" element={<Registrations />} />
            <Route path="instituition" element={<Instituition />} />
          </Route>

          <Route
            path="/properties/:id/licenses"
            element={<PropertyLicenses />}
          />
          <Route
            path="/properties/:id/licenses/register"
            element={<PropertyRegisterLicense />}
          />
          <Route path="/register/property" element={<RegisterProperty />} />
          <Route
            path="/register/property/form"
            element={<RegisterPropertyForm />}
          />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default Routing;
