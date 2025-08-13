import TenziesLayout from './TenziesLayout';

export default function Dies(props) {
  const targetNumber = Math.ceil(Math.random() * 6);
  // console.log(targetNumber);
  return (
    <>
      <button
        onClick={() => props.hold(props.id)}
        style={{ backgroundColor: props.isHeld ? '#59E391' : '' }}
      >
        {props.value}
      </button>
    </>
  );
}
