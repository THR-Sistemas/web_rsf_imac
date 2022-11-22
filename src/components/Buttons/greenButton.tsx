import './greenButton.css'

function GreenButton(props: any) {
    return (
      <div className="greenButton">
        <div>{props.name}</div>
      </div>
    );
  }
  
  export default GreenButton;
  