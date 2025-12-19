import React ,{useState,useEffect} from 'react';
import axios from 'axios';

function HelloTeam(){
    const[message,SetMessage] = useState('');
    useEffect(()=>{
        axios.get('http://localhost:8000/Register/hello-team/')
        .then(response=>{
            SetMessage(response.data.message);
        })
        .catch(error=>{
            console.log(error);
        })
    },[]);

    return(
        <div>
            <h1>Vehical breakdown system..</h1>
            <h3>{message}</h3>
        </div>
    )
}

export default HelloTeam;