import React, { createContext } from 'react'
import { useContext } from 'react'


const UserContext=createContext()

const Bonus = () => {
    name="musskan"
  return (
//    < Parent name={name}/>
<UserContext.Provider value={name} >
    <Parent/>
</UserContext.Provider>
  )
}



function Parent(){
    return (
        <>
        <h2>Parents</h2>
   < Child />
   </>
        
  )
 
}

function Child(){
    return (
   <>
   <h2>childs</h2>
   < Greet/>
   </>
  )

}

function Greet(){
    const name=useContext(UserContext)
   return (
   <h1>hello,{name}</h1>
   )
}

export default Bonus
