import { useState,useEffect } from "react";





function Home  () {

    const [users, setUSers] = useState([])

    const fetchUsers = () =>{
          fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(json => console.log(json))
            console.log("users fatched..");
            
    }

   useEffect(fetchUsers, [])
   console.log(users);
   


  
  return (
    <>
     <h1>Home</h1>
    </>
  );
};

export default Home;