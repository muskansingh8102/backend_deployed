import React from 'react'

const List = () => {
    // const fruits=["apple","mango","grapes"]
    const user=[
        {id:1,name:"muskan",age:25},
        {id:2,name:"muskan2",age:35}
    ]
  return (
    <div>
        {
            user.map((student)=>{
               return(
                <div key={student.id}>
                    <h2>{student.name}</h2>
                    <p>{student.age}</p>
                </div>

               )
                // <div key={student.id}>
                //     <h2>{student.name}</h2>
                //     <p>{student.age}</p>
                // </div>

            })
        }
    </div>
    // <div>
    //   <ul>
    //     {fruits.map((fruit,index)=>{
    //         <li key={index}>{fruit}</li>

    //     })

    //     }


    //   </ul>
    // </div>
  )
}

export default List
