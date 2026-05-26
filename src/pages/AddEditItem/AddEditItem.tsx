import { useState, useEffect } from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import { ChevronLeft } from "react-bootstrap-icons"; 
import UploadImage from "../../components/UploadImage/UploadImage"; 
import './AddEditItem.css'

export default function AddEditItem() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: null as File | null,
  });

  const [initialImageUrl, setInitialImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit) {
      axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
         const data = res.data; 
         setFormData({
            name: data.name,
            price: data.price,
            image: null
         });
         setInitialImageUrl(data.image_url);
      }).catch(err => console.log(err));
    }
  }, [id, isEdit, token]);

  const handleSubmit = () => {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price);
    if (formData.image) {
        data.append("image", formData.image);
    }

    if (isEdit) {
        data.append("_method", "PUT");
        axios.post(`https://dashboard-i552.onrender.com/api/items/${id}`, data, {
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
        }).then(() => navigate("/dashboard")).catch(err => console.log(err));
    } else {
        axios.post(`https://dashboard-i552.onrender.com/api/items`, data, {
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
        }).then(() => navigate("/dashboard")).catch(err => console.log(err));
    }
  };

  return (
    <div className="p-1 p-md-4 p-lg-4">
      
 
      <div>
         <Link to="/dashboard" className="text-decoration-none text-dark d-inline-block">
            <div className="rounded-circle d-flex align-items-center justify-content-center borde-Color" 
                 style={{width: '40px', height: '40px', cursor:'pointer', border: '1px solid #ccc'}}>
                <ChevronLeft size={20}/>
            </div>
         </Link> 
      </div>

    
      <div style={{ margin: "50px 0px" }}>
        <h2 className="fw-semibold text-uppercase m-0 f-40" >
            {isEdit ? "Edit Item" : "Add New Item"}
        </h2>
      </div>

      <Row>
       
       
        <Col md={6}>
          <Form className="d-flex flex-column  ">
             <Form.Group className=" m-60">
                <Form.Label className="text-muted  mb-2 fw-medium fs-2" style={{color:'#6C6C6C' , fontSize:'32px'}}>Name</Form.Label>
                <Form.Control 
                    type="text" 
                    placeholder="Enter product name" 
                    className="p-2 bg-light rounded-3"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
             </Form.Group>
            
             <Form.Group className=" m-60">
                <Form.Label className="text-muted mb-2 fw-medium " style={{color:'#6C6C6C', fontSize:'32px'}}>Price</Form.Label>
                <Form.Control 
                    type="number" 
                    placeholder="Enter product price" 
                    className="p-2 bg-light rounded-3"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                />
             </Form.Group>
          </Form>

         

        </Col>

     
        <Col md={6} className="d-flex justify-content-start upload">
            
            <div className="w-100 h-100 d-flex flex-column" style={{maxWidth: '400px'}}> 
                
                
       <div className="flex-grow-1">
                    <UploadImage 
                        label="Image"
                  height="209px"
                        labelClassName="label-dashboard"  
                        onChange={(file) => setFormData({...formData, image: file})} 
                        initialImage={initialImageUrl}
                    />
                </div>
            </div>
        </Col>
                  <div className=" d-flex justify-content-center m-120">
            <Button 
                className="text-white border-0 py-2 fw-medium fs-2 " 
                style={{backgroundColor: '#FEAF00' ,borderRadius:'4px' ,width:'200px'}}
                onClick={handleSubmit}
            >
                Save
            </Button>
          </div>
      </Row>
    </div>
  );
}