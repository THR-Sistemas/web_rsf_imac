import { Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp';
import SingIn from './pages/singIn';
import SingUP2 from './pages/singUp/step2/singUpStep2';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Visao from './pages/Vision';

function Routing() {
  return (
    <Routes>
      <Route path="/singUp" element={<SingUp />} />
      <Route path="/login" element={<SingIn />} />
      <Route path="/singUP2" element={<SingUP2 />} />
      <Route path="/visao" element={<Visao />} />
      <Route element={<Navbar />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default Routing;
