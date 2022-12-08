import './imacLogo.css';
import i from '../../images/imac/i.png';
import m from '../../images/imac/m.png';
import a from '../../images/imac/a.png';
import c from '../../images/imac/c.png';
import imacSimbol from '../../images/imacSimbol/imacSimbol.png';
import { Small } from '../../assets/styles';

function ImacLogo(props: any) {
  return (
    <div>
      <div className="simbolImac">
        <img src={imacSimbol} alt="i" />
      </div>
      <div className="imacLogo">
        <img src={i} alt="i" className="letter" />
        <img src={m} alt="m" className="letter" />
        <img src={a} alt="a" className="letter" />
        <img src={c} alt="c" className="letter" />
      </div>
      {props.footerLogo ? (
        <div className="institutoDoMA">
          <Small fontSize="8px">INSTITUTO DO MEIO AMBIENTE DO ACRE</Small>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}

export default ImacLogo;
