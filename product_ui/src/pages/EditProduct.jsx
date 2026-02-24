
import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Spinner, Modal, InputGroup } from "react-bootstrap"
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL

function EditProduct() {
    const [product, setProduct] = useState({name:'', price:'',category:''})
    let [showSpinner, setShowSpinner] = useState(false);
    const [show, setShow] = useState(false);
    const navigate = useNavigate();
    const params = useParams();

    const handleClose = () => {
        setShow(false)
        navigate('/products')
    }

    function doEditProduct(e) {
        setShowSpinner(true);
        e.preventDefault();
        axios({
            url: apiUrl + '/api/products/' + params.id,
            method: 'put',
            data: product
        }).then((result) => {
            if (result.data.success) {
                setShowSpinner(false);
                setShow(true);

            }
        }).catch((Error) => {
            console.log(Error)
            setShowSpinner(false);
        })
    }

    useEffect(() => {
        setShowSpinner(true);
        axios({
            url: apiUrl + '/api/products/' + params.id,
            method: 'get'
        }).then((result) => {
            setProduct(result.data.data)
            setShowSpinner(false);
        }).catch((err) => {
            console.log(err)
            setShowSpinner(false);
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
            <h2 className="my-3 text-center">Edit Product</h2>
            <Form onSubmit={doEditProduct}>
                <Row className="mb-3">
                    <Form.Group as={Col} >
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" value={product.name} name="name" placeholder="Enter Products Name" onChange={handlChange} />
                    </Form.Group>

                    <Form.Group as={Col} >
                        <Form.Label>Price</Form.Label>
                        <InputGroup>
                        <InputGroup.Text>&#8377;</InputGroup.Text>
                        <Form.Control type="Number" name="price" value={product.price} placeholder="Enter Products Price" onChange={handlChange} />
                        </InputGroup>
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
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Success</Modal.Title>
                </Modal.Header>
                <Modal.Body>product has been updated successfully...</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
            {showSpinner && (
                <div className="position-fixed top-50 start-50 translate-middle ">
                    <Spinner animation="border" />
                </div>
            )}
        </Container>
    );
}
export default EditProduct