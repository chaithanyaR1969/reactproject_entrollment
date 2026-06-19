import React,{useEffect,useState} from 'react'
import Nav from '../components/Nav'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const ViewStudent = () =>{
    const [students,setStudents]=useState([])

    const navigate = useNavigate()
    function fetchData(){
        axios.get("http://localhost:3000/student")
        .then(x=>setStudents(x.data))
        .catch(err=>console.log(err))
    }

    useEffect(()=>{
        fetchData()
    },[])

    function handleUpdate(id){
        navigate(`/UpdateStudent/${id}`)
    }

    function handleDelete(id){
        axios.delete(`http://localhost:3000/student/${id}`)
        .then(()=>{
            fetchData()
            toast.success("Deleted")
        })
        .catch(err=>console.log(err))
    }

    return (
        <>
        <Nav/>
        <center><h1>View Student</h1></center>
        {students.map((x)=>{
            return <div>
                <h2>Name:{x.name}</h2>
                <h2>Email:{x.email}</h2>
                <h2>Department:{x.department}</h2>
                <h2>Course:{x.course}</h2>
                <button onClick={()=>{handleUpdate(x.id)}}>Edit</button>
                <button onClick={()=>{handleDelete(x.id)}}>Delete</button>
            </div>
        })}
        </>
    )
}
export default ViewStudent