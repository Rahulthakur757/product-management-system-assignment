import { BrowserRouter, Route, Routes} from "react-router-dom"
import AddProduct from "./pages/AddProduct"
import ProductList from "./pages/ProductsList"
import EditProduct from "./pages/EditProduct"
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<AddProduct></AddProduct>}></Route>
      <Route path="/products" element={<ProductList></ProductList>}></Route>
      <Route path="/edit/:id" element={<EditProduct></EditProduct>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
