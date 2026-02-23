
import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const apiUrl = import.meta.env.VITE_API_URL

console.log("apiurl", apiUrl)
function AddProduct() {

    const [name, setName] = useState('');
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('')
    const navigate = useNavigate();

    function doAddProduct(e) {
        e.preventDefault();
        if (!name || !price || !category) {
            alert("All field are required to fill")
            return
        }

        const data = {
            name,
            price,
            category
        };
        console.log("data", data)
        axios({
            url: apiUrl +'/api/products',
            method: 'post',
            data: data
        }).then((result) => {
            if (result.data.success) {
                alert("Product is saved successfully in database")
                setName('');
                setPrice('');
                setCategory('');
                navigate('/products')
            }

        }).catch((Error) => {
            console.log(Error)
        })
    }
    return (
        <Container fluid>
            <Form onSubmit={doAddProduct}>
                <Row className="mb-3">
                    <Form.Group as={Col} >
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" value={name} placeholder="Enter Products Name" onChange={(e) => { setName(e.target.value) }} />
                    </Form.Group>

                    <Form.Group as={Col} >
                        <Form.Label>Price</Form.Label>
                        <Form.Control type="Number" value={price} placeholder="Enter Products Price" onChange={(e) => { setPrice(e.target.value) }} />
                    </Form.Group>
                </Row>
                <Row className="mb-3">
                    <Form.Group as={Col} >
                        <Form.Label>Category</Form.Label>
                        <Form.Control type="text" value={category} placeholder="Enter Products Gategory" onChange={(e) => { setCategory(e.target.value) }} />
                    </Form.Group>
                </Row>

                <Button type="submit" className="ms-3" variant="success">Add Product</Button>

            </Form>
        </Container>
    );
}

export default AddProduct;