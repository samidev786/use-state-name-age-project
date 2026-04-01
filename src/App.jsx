import { useState } from 'react'


function App() {
  const [name,setName] = useState(null);
  const [age,setAge] = useState(null);
 return(
  <div className='main'>
  <h2 className="name">{name==null?"Name not selected":name}</h2>
  <h2 className="age">{age==null?"Age not selected":age}</h2>
  <div className="input-parent">
    <h3>Name</h3>
    <input type="text" onInput={(e)=>{
    e.target.value == ""?setName(null):setName(e.target.value)
    }}/>
    <h3>Age</h3>
  <input type="number" onInput={(e)=>{
    e.target.value==""?setAge(null):setAge(e.target.value)
    }}/>
  </div>
  </div>
 )
}

export default App;
