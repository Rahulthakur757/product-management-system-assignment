import axios from "axios";
import { useEffect } from "react";
import { useState } from "react"
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const apiUrl = import.meta.env.VITE_API_URL


function ProductList() {
    const [products, setProdusts] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        axios({
            url: apiUrl+'/api/products',
            method: 'get'
        }).then((result) => {
            if (result.data.success) {
                setProdusts(result.data.data)
            }
        }).catch((err) => {
            console.log(err);
        })
    }, [])

    function goToEdit(id){
        navigate('/edit/' + id)
    }

    function goToDelete(id){
        axios({
            url: apiUrl+'/api/products/'+id,
            method: 'delete'
        }).then((result) => {
            if (result.data.success) {
                
                setProdusts(prevProducts =>
                prevProducts.filter(product => product._id !== id)
            );
            alert("Products are deleted succesfully")
            }
        }).catch((err) => {
            console.log(err)

        })
    }

    function goToAddProduct(){
        navigate('/')
    }
    return (
        <>
            <table className="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>In Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product) =>
                            <tr key={product._id}>
                                <td>{product.name}</td>
                                <td>{product.price}</td>
                                <td>{product.category}</td>
                                <td>{product.inStock ? "Yes" : "No"}</td>
                                <td>
                                    <button className="btn btn-primary ms-2" onClick={() => goToEdit(product._id)}>Edit</button>
                                    <button className="btn btn-danger ms-4" onClick={() => goToDelete(product._id)}>Delete</button>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
            <Button className="ms-3" variant="success" onClick={goToAddProduct}>Add Product</Button>
        </>
    )
}
export default ProductList