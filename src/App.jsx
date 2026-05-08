import {BrowserRouter,Routes,Route} from "react-router-dom"
import Product from "./Product"
import ProductDetails from "./ProductList"

export default function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Product />}/>
      <Route path="/productlist/:id" element={<ProductDetails />}/>
    </Routes>
    </BrowserRouter>
  )
}