
import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap"
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL

function EditProduct() {
    const [product, setProduct] = useState({})
    const navigate = useNavigate();
    const params = useParams();

    function doEditProduct(e) {
        e.preventDefault();
        axios({
            url: apiUrl+'/api/products/' + params.id,
            method: 'put',
            data: product
        }).then((result) => {
            if (result.data.success) {
                alert("Product is Update successfully")
                navigate('/products')
            }
        }).catch((Error) => {
            console.log(Error)
        })
    }

    useEffect(() => {
        axios({
            url: apiUrl+'/api/products/' + params.id,
            method: 'get'
        }).then((result) => {
            setProduct(result.data.data)
        }).catch((err) => {
            console.log(err)
        })
    }, [params.id])

    function handlChange(e) {
        let name = e.target.name
        let value = e.target.value
        setProduct((previous) => {
            return {
                ...previous, [name]: value
            }
        })
    }
    return (
        <Container fluid>
            <Form onSubmit={doEditProduct}>
                <Row className="mb-3">
                    <Form.Group as={Col} >
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" value={product.name} name="name" placeholder="Enter Products Name" onChange={handlChange} />
                    </Form.Group>

                    <Form.Group as={Col} >
                        <Form.Label>Price</Form.Label>
                        <Form.Control type="Number" name="price" value={product.price} placeholder="Enter Products Price" onChange={handlChange} />
                    </Form.Group>
                </Row>
                <Row className="mb-3">
                    <Form.Group as={Col} >
                        <Form.Label>Category</Form.Label>
                        <Form.Control type="text" name="category" value={product.category} placeholder="Enter Products Gategory" onChange={handlChange} />
                    </Form.Group>
                </Row>

                <Button type="submit" className="ms-3" variant="success">Submit</Button>

            </Form>
        </Container>
    );
}
export default EditProduct