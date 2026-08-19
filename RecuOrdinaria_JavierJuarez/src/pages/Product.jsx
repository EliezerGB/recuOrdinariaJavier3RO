import { useEffect,useState } from "react";
import SearchBar from '../components/SearchBar'
import statCard from '../components/StatCard'
import CommentCard from "../components/commentCard";
import CommentForm from "../components/CommentForm";

const API_URL = import.meta.env.VITE_API_URL||'https://'

const Products = ({showForm,setShowForm}) => {
    const[Comments,setComments] = useState({})
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState('')
    const [succes,setSucces] = useState('')
    const [searchTerm,setSearchTerm] = useState('')
    const[selectedComment, setSelectedComment] = useState('null')
    const [submiting,setSubmiting] = useState(false)

    const featchComments = async ()=>{
        setLoading(true)
        setError('')
        try{
            const response = await fetch(API_URL)
            if(!response.ok)"error('error al obtener las publicaciones de la API')"
        }catch(error){
            
        }
    }
} 