import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [data, setData] = useState({Username:"",
    Password:""
  })

   const [welcome, setWelcome] = useState(false)
   const [valid, setValid] = useState(false);

   const handleChange = (e)=>{
      const {name, value} = e.target
      setData({
        ...data,
        [name] : value,
      })
   }

   const handleSubmit = (e)=>{
     e.preventDefault();
     if(data.Username === "user" && data.Password=== "password"){
      setWelcome(true);
      setValid(false);
     }
     else{
      setValid(true)
     }
   }
  return (
    <div className="App">
       <h1>Login Page</h1>
       {valid ? (
        <p>Invalid username or password</p>
       ): ""}
       {welcome=== false ?
        (<form className='form' onSubmit={handleSubmit}>
        <div className='form-group'>
        <label>
          Username:
        </label>
        <input placeholder='Username' type='text' value={data.Username} required onChange={(e)=>handleChange(e)} name='Username'></input>
        </div>
        <div className='form-group'>
        <label>
          Password:
        </label>
        <input placeholder='Password' type='password' value={data.Password} required onChange={(e)=>handleChange(e)} name='Password'></input>
        </div>
        <button type='submit'>Submit</button>
       </form>) : 
       (<p>Welcome, user!</p>
       )}
    </div>
  );
}

export default App;
