import './imacLogo.css';
import i from '../../images/imac/i.png';
import m from '../../images/imac/m.png';
import a from '../../images/imac/a.png';
import c from '../../images/imac/c.png';

function ImacLogo() {
  return (
    <div className="imacLogo">
      <img src={i} alt="i" className="letter" />
      <img src={m} alt="m" className="letter" />
      <img src={a} alt="a" className="letter" />
      <img src={c} alt="c" className="letter" />
    </div>
  );
}

export default ImacLogo;
