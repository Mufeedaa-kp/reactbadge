import {useNavigate} from "react-router-dom"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

import axios from "axios" 


export default function ProductDetails(){
    const { id } = useParams();
    const navigate = useNavigate()
    const [product,setProduct] = useState(null)

    useEffect(() => {
        axios.get(`https://dummyjson.com/products/${id}`)
        .then((res) => setProduct(res.data))
        .catch((err) => console.log(err))

    },[id])
    console.log("data" ,product)
    
    
    return(
        <>
        <h2>Product Details</h2>
        
<button onClick={() => navigate("/")}>go back</button>
{product &&
<> 
<p>{product.title}</p>
<p>{product.price}</p>
<p>{product.category}</p>
</> 
}

</>
)
}