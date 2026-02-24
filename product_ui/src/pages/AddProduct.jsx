
import { useState } from "react";
import { Container, Row, Col, Form, Button, Spinner, Modal, InputGroup } from "react-bootstrap"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const apiUrl = import.meta.env.VITE_API_URL

console.log("apiurl", apiUrl)
function AddProduct() {

    const [name, setName] = useState('');
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('')
    let [showSpinner, setShowSpinner] = useState(false);
    const [show, setShow] = useState(false);
    const [modalTitle, setModalTitle] = useState('')
    const [modalMessage, setModalMessage] = useState('')
    const navigate = useNavigate();
    const handleClose = () => {
        setShow(false)
        if (modalTitle === "Success") {
            navigate('/products');
        }

    }

    function doAddProduct(e) {
        setShowSpinner(true);
        e.preventDefault();
        if (!name || !price || !category) {
            setModalTitle("Error");
            setModalMessage("All fields are required to fill.");
            setShow(true);
            setShowSpinner(false);
            return
        }

        const data = {
            name,
            price,
            category
        };
        console.log("data", data)
        axios({
            url: apiUrl + '/api/products',
            method: 'post',
            data: data
        }).then((result) => {
            if (result.data.success) {
                setModalTitle("Success");
                setModalMessage("Product has been saved successfully.");
                setShowSpinner(false);
                setShow(true);
                setName('');
                setPrice('');
                setCategory('');

            }

        }).catch((Error) => {
            console.log(Error)
            setShowSpinner(false)
        })
    }
    return (
        <Container fluid>
            <h2 className="my-3 text-center">Add New Product</h2>
            <Form onSubmit={doAddProduct}>
                <Row className="mb-3">
                    <Form.Group as={Col} >
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" value={name} placeholder="Enter Products Name" onChange={(e) => { setName(e.target.value) }} />
                    </Form.Group>

                    <Form.Group as={Col} >
                        <Form.Label>Price</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>&#8377;</InputGroup.Text>
                            <Form.Control type="number" value={price} placeholder="Enter Products Price" onChange={(e) => { setPrice(e.target.value) }} />
                        </InputGroup>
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
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{modalTitle}</Modal.Title>
                </Modal.Header>
                <Modal.Body>{modalMessage}</Modal.Body>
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

export default AddProduct;