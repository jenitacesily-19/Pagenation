import PageDirect from "./components/pagedirect";
import { useState, useEffect } from "react";
import axios from 'axios';
import './App.css'
function App() {
  const [table,setTable] =useState([]);
  useEffect(() =>{
    fetchdata();
  }, []);
  const fetchdata= async () =>{
    try{
      const data= await axios.get("https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json");
      setTable(data.data);
    }
    catch(error){
       console.error("Error: ", error);
    }
  }
  return (
    <div>
    
    <PageDirect items={table}/>
    </div>
  )
}

export default App;
