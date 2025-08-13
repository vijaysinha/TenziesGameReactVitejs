import Dies from './Dies';

export default function TenziesLayout(props) {
  console.log(props.btn);
  return (
    <>
      <div className="container">
        <div className="outer">
          <div className="inner">
            <div className="innerTop"></div>
            <div className="innerBtn"></div>
          </div>
        </div>
      </div>
    </>
  );
}
