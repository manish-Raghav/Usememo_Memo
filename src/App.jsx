import { useState ,useEffect } from 'react';
import Counter from './Counter';
import { memo } from 'react';
import Student from './Student';

function App() {
  const [count, setCount] = useState(0);
  const [incount, setinCount] = useState(0);
  const ince = () => {
    setCount((precount) => precount + 1);
  };

  const obj={
    name:'manish',
    roll:1001,
    age:23
  }


  return (
    <>
       <div>
        <Counter count={count} />
        <button onClick={ince}> increament </button>
      </div>

      <div>
        <h1> Incounter: {incount} </h1>
        <button onClick={() => setinCount(incount + 2)}> increament </button>
      </div>

      <div>
        {<Student obj={obj}  />}
      </div>
    </>
  )
}

export default  App
