import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios"

export default function Product(){
    const[product,setProduct] = useState([])
    const [search,setSearch] = useState("")
   
    const navigate = useNavigate()

    useEffect(() => {
        axios.get("https://dummyjson.com/products")
        .then((res) => setProduct(res.data.products))
        .catch((err) => console.log(err))
    },[])
    
    const handleSearch = product.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))

    return(
        <>
        <input 
        type="text"
        value={search}
        placeholder="search..."
        onChange={(e) => setSearch(e.target.value)}
        />
        
            <select>
                {product.map((i) => (
                    <option key={i.id}>{i.category}</option>
                ))}
            </select>
        {handleSearch.map((item) => (
            <div key={item.id}>
                <p>{item.title}</p>
                <p>{item.category}</p>
                <p>{item.price}</p>
                <button onClick={() => navigate(`/productlist/${item.id}`)}>details</button>
            </div>
        ))}
        </>
    )
}