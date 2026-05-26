import { useState, useEffect } from "react";
import { Row, Form, Button, Modal, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiSearch } from "react-icons/fi";
import type { Product } from "../../Interfaces/Interfaces";
import "./Products.css";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function Products() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchItems = () => {
    setLoading(true);
    axios
      .get("https://dashboard-i552.onrender.com/api/items", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const allData = res.data.data || res.data;
        setItems(Array.isArray(allData) ? allData : []);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const ITEMS_PER_PAGE = 8;
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPagesCalc = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPagesCalc) setCurrentPage(page);
  };

  const handleDelete = () => {
    if (selectedId) {
      axios.delete(`https://dashboard-i552.onrender.com/api/items/${selectedId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(() => {
          setShowDeleteModal(false);
          fetchItems();
        })
        .catch(err => console.log(err));
    }
  };

  const handleImageError = (e: any) => {
    e.target.src = "/assets/images/image 2.png";
  };

  const renderPagination = () => {
    const pages = [];
    if (totalPagesCalc <= 5) {
      for (let i = 1; i <= totalPagesCalc; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, '...', totalPagesCalc);
      } else if (currentPage >= totalPagesCalc - 2) {
        pages.push(1, '...', totalPagesCalc - 2, totalPagesCalc - 1, totalPagesCalc);
      } else {
        pages.push(1, '...', currentPage, '...', totalPagesCalc);
      }
    }

    return (
      <div className="d-flex justify-content-center align-items-center pagination-wrapper">
        <button style={{ cursor: 'pointer' }} className="page-control-btn" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}> <ChevronLeft size={9} /></button>
        {pages.map((page, idx) => (
          page === '...' ? <span key={idx} className="mx-2 text-muted">...</span> :
            <div key={idx} className={`page-circle ${currentPage === page ? 'active' : ''}`} onClick={() => handlePageChange(page as number)}>
              {page}
            </div>
        ))}
        <button style={{ cursor: 'pointer' }} className="page-control-btn " onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPagesCalc}> <ChevronRight size={9} /></button>
      </div>
    );
  };

  return (
    <div className="pt-3">
      <div className="d-flex justify-content-center mb-3">
        <div className="search-container">
          <Form.Control
            type="text"
            placeholder="Search product by name"
            className="search-input"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          />
          <FiSearch className="search-icon" size={20} />
        </div>
      </div>

      <div className="d-flex justify-content-end mb-5 px-2">
        <Button className="btn-custom shadow-sm" onClick={() => navigate('/dashboard/add')}>
          ADD NEW PRODUCT
        </Button>
      </div>

   
      {loading ? <p className="text-center mt-5">Loading...</p> : (
        <Row xs={1}
          sm={2}
          md={2}
          lg={3}
          xl={4}
          className="products-grid">
          {paginatedItems.map((item) => (
           
              <Card className="h-100 product-card border-0 shadow-sm" key={item.id}>
            
                <div className="img-wrapper position-relative">
                  <Card.Img
                    variant="top"
                    src={item.image_url}
                    onError={handleImageError}
                    className="object-fit-contain p-4"
                    style={{ maxHeight: '100%', maxWidth: '100%' }}
                    alt={item.name}
                  />

                  <div
                    className="card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/dashboard/items/${item.id}`)} 
                  >
                 
                    <h5 className="mb-3 fw-500 text-dark text-uppercase px-2 text-center fs-30 " >
                      {item.name}
                    </h5>

                  
                    <div className="d-flex gap-2" onClick={(e) => e.stopPropagation()}>
                      <Button style={{ cursor: 'pointer' }} variant="warning" className="text-white fw-bold px-3 edit-btn"  onClick={() => navigate(`/dashboard/edit/${item.id}`)}>Edit</Button>
                      <Button style={{ cursor: 'pointer' }} variant="danger" className="fw-bold px-3 delete-btn" onClick={() => { setSelectedId(item.id); setShowDeleteModal(true); }}>Delete</Button>
                    </div>
                  </div>
                </div>

                
              </Card>
          
          ))}
        </Row>
      )}

   
      {!loading && filteredItems.length > 0 && renderPagination()}

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered className="modal-lg modal-xl ">
        <Modal.Body className="text-center p-5 p-md-5 p-sm-5">
          <h5 className=" mb-md-5 mb-sm-4 mb-4 mb-lg-80">Are you sure you want to delete the product?</h5>
          <div className="d-flex justify-content-center gap-5 gap-lg-50">
            <Button variant="warning" className="text-white px-4 fw-bold approved" onClick={handleDelete}>Yes</Button>
            <Button variant="warning" className="px-4 border fw-bold text-white not-approved" onClick={() => setShowDeleteModal(false)}>No</Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}