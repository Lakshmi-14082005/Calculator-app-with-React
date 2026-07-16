import { useState } from 'react';
import Header from './components/Header';
import "./app.css";

const App = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className='container'>
      <Header inputValue={inputValue} setInputValue={setInputValue} />
    </div>
  );
};

export default App;