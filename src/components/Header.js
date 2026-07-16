import Body from './Body'; 

const Header = ({ inputValue, setInputValue }) => {
  

  return (
    <div className="grid-text-center">
      <div className="shadow p-3 mb-5 bg-body-tertiary rounded">
        <div className="g-col-4">
          <input 
            className="form-control" 
            type="text" 
            placeholder="0"
            aria-label="default input example" 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)}  
          />
        </div>
        <div className="g-col-4"> 
          <Body inputValue={inputValue} setInputValue={setInputValue} />
        </div>
      </div>
    </div>
  );
};

export default Header;