import './standarButtom.css';

function StandarButtom(props: any) {
  return (
    <div>
      <input className="standarButtom" type="submit" value={props.name} />
    </div>
  );
}

export default StandarButtom;
