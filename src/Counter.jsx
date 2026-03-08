import React, { memo, useMemo } from 'react';
import { useEffect } from 'react';

const Counter = ({ count }) => {
 console.log('rendring counter');
  
    const sun = () => {
        let i=0;
      for ( i = 0; i <= 1000000000; i++) { i=i+1;}
      return i;
    };

   const tl= useMemo(()=>sun(),[])  ;


  return (
    <>
      <h1> {count}</h1>
    </>
  );
};
export default memo( Counter);