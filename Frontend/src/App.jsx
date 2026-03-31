import React from 'react'
import axios from '../Utils/Axios'
const App = () => {
  return (
    <div>
      <h1>App</h1>
      <button onClick={async () => {
        const res = await axios.post("/", { username: "Easyskill" })
        console.log(res);
        if (res.data.token) {
          localStorage.setItem("token", res.data.token)
        } else {
          console.error("Failed to obtain token");
        }
      }
      }>Click Me!</button>


      <button onClick={async () => {
        const res = await axios.get("/profile")
        console.log(res);
      }}>Profile</button>
    </div>
  )
}

export default App
