
const Body = ({ setInputValue }) => {

  const handleClick = (value) => {
    setInputValue((prev) => prev + value);
  };

  const handleCalculate = () => {
    try {
      setInputValue((prev) => eval(prev).toString());
    } catch {
      setInputValue("Error");
    }
  };
  const handleClear = () => {
    setInputValue("");
  };
  const handleBackspace = () => {
    setInputValue((prev) => prev.slice(0, -1));
  };
  return (
    <div className="btn-container">
      <div className="rows">
        <button className="btn btn-primary" onClick={() => handleClick("7")}>7</button>
        <button className="btn btn-primary" onClick={() => handleClick("8")}>8</button>
        <button className="btn btn-primary" onClick={() => handleClick("9")}>9</button>
        <button className="btn btn-primary" onClick={() => handleClick("/")}>/</button>
      </div>
      <div className="rows">
        <button className="btn btn-primary" onClick={() => handleClick("4")}>4</button>
        <button className="btn btn-primary" onClick={() => handleClick("5")}>5</button>
        <button className="btn btn-primary" onClick={() => handleClick("6")}>6</button>
        <button className="btn btn-primary" onClick={() => handleClick("*")}>*</button>
      </div>
      <div className="rows">
        <button className="btn btn-primary" onClick={() => handleClick("1")}>1</button>
        <button className="btn btn-primary" onClick={() => handleClick("2")}>2</button>
        <button className="btn btn-primary" onClick={() => handleClick("3")}>3</button>
        <button className="btn btn-primary" onClick={() => handleClick("-")}>-</button>
      </div>
      <div className="rows">
        <button className="btn btn-primary" onClick={() => handleClick("0")}>0</button>
        <button className="btn btn-primary" onClick={() => handleClick(".")}>.</button>
        <button className="btn btn-primary" onClick={() => handleClick("+")}>+</button>
        <button className="btn btn-primary" onClick={handleCalculate}>=</button>
      </div>
      <div className="rows">
        <button className="btn btn-primary" onClick={() => handleClick("%")}>%</button>
        <button className="btn btn-danger" id='clear' onClick={handleClear}>C</button>
        <button className="btn btn-dark" id='backSpace' onClick={handleBackspace}>⌫</button>
      </div>
    </div>
  );
};

export default Body;