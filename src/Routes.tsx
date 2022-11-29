import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp/singUp';
import SingIn from './pages/singIn/SingIn';

function Routing() {
  return (
    <Router>
      <Routes>
        <Route path="/singUp" element={<SingUp />} />
        <Route path="/" element={<SingIn />} />
      </Routes>
    </Router>
  );
}

export default Routing;
