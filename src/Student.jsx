import React, { useMemo } from 'react'

const Student = ({obj}) => {
   

    const cali=()=>{
      let i=0;
      for(i;i<=1000000000;i++) i=i+1

      return i;
         
    }
     const k = useMemo(()=>cali(),[obj.name])

  return (
    <div>
      <h3>{obj.name}</h3> <br/> 
        <h3>{obj.age}</h3> <br/>
        <h3> count:{k}</h3> <br/>
    </div>
  )
}

export default Student
