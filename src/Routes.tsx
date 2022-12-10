import { Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp';
import SingIn from './pages/singIn';
import SingUP2 from './pages/singUp/step2/singUpStep2';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Properties from './pages/Properties';
import RegisterProperty from './pages/RegisterProperty';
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

function Routing() {
  return (
    <Routes>
      <Route path="/singUp" element={<SingUp />} />
      <Route path="/login" element={<SingIn />} />
      <Route path="/singUP2" element={<SingUP2 />} />
      <Route path="/visao" element={<Visao />} />
      <Route element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id/licenses" element={<PropertyLicenses />} />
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
        <Route path="/cadastros" element={<Cadastros />} />
        <Route path="/UsuariosCadastrados" element={<UsuariosCadastrados />} />
        <Route path="/DetalhesUsuario" element={<DetalhesUsuario />} />
        <Route path="/EditarUsuario" element={<EditarUsuario />} />
        <Route path="/CadastrarUsuario" element={<CadastrarUsuario />} />
      </Route>
    </Routes>
  );
}

export default Routing;
