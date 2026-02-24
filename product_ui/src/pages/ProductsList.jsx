import axios from "axios";
import { useEffect } from "react";
import { useState } from "react"
import { Container, Button, Spinner, Modal, Pagination } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const apiUrl = import.meta.env.VITE_API_URL


function ProductList() {
    const [products, setProducts] = useState([]);
    let [showSpinner, setShowSpinner] = useState(false);
    const [show, setShow] = useState(false);
    let [isDelete, setIsDelete] = useState(false);
    const navigate = useNavigate();

    // const [totalPages, setTotalPages] = useState(1)
    // const [pageNo, setPageNo] = useState(1)
    // const [totalProduct, setTotalProduct] = useState(0)
    // const limit = 5
    let [nop, setNop] = useState(1);
    let [pageNo, setPageNo] = useState(1);
    let [totalProduct, setTotalProduct] = useState(0)
    let productperpage = 3;
    let items = [];
    for (let i = 1; i <= nop; i++) {
        items.push(
            <Pagination.Item key={i} onClick={() => setPageNo(i)}>{i}</Pagination.Item>
        )
    }
    const handleClose = () => {
        setShow(false)
        setIsDelete(true)
    }

    useEffect(() => {
        axios({
            url: apiUrl + '/api/products',
            method: 'get',
            params: {
                pageNo: pageNo,
                limit: 3, t: new Date().getTime()
            }
        }).then((result) => {
            if (result.data.success) {
                setProducts(result.data.data);  // typo fix
                // setTotalProduct(result.data.totalCount);
                // setTotalPages(Math.ceil(totalCount / limit)); // fix here
                setTotalProduct(result.data.totalCount)
                setNop(Math.ceil(result.data.totalCount / productperpage));
            }
        }).catch((err) => {
            console.log(err);
        })
    }, [isDelete, pageNo])




    function goToEdit(id) {
        navigate('/edit/' + id)
    }

    function goToDelete(id) {
        setShowSpinner(true);
        axios({
            url: apiUrl + '/api/products/' + id,
            method: 'delete'
        }).then((result) => {
            if (result.data.success) {

                setProducts(prevProducts =>
                    prevProducts.filter(product => product._id !== id)
                );
                setShow(true);
                setShowSpinner(false);
            }
        }).catch((err) => {
            console.log(err)
            setShowSpinner(false);

        })
    }

    function goToAddProduct() {
        navigate('/')
    }



    return (
        <>
            <Container fluid >
                <div className="table-responsive">
                    <h2 className="my-3 text-center">Product List</h2>
                    <table className="table align-middle">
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
                                            <div className="d-flex flex-column flex-md-row gap-2">
                                                <Button size="sm" variant="primary" onClick={() => goToEdit(product._id)}>Edit</Button>
                                                <Button size="sm" variant="danger" onClick={() => goToDelete(product._id)}>Delete</Button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                    <div className="d-flex justify-content-center">
                        {totalProduct > productperpage ? <Pagination>{items}</Pagination> : " "}
                    </div>
                    <Button className="ms-3" variant="success" onClick={goToAddProduct}>Add Product</Button>

                    <Modal show={show} onHide={handleClose}>
                        <Modal.Header closeButton>
                            <Modal.Title>Success</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>product has been deletd successfully...</Modal.Body>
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

                    {/* <div className="d-flex justify-content-center">
                        {<Pagination>{items}</Pagination>}
                    </div> */}

                </div>
            </Container>
        </>
    )
}
export default ProductList