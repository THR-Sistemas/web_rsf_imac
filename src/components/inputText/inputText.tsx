import './inputText.css';

function InputText(props: any) {
  return (
    <div>
      <input
        className="InputText"
        type="text"
        name="inputText"
        placeholder={props.name}
      />
    </div>
  );
}

export default InputText;
