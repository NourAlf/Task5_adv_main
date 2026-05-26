import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Row, Col, Image, Container } from "react-bootstrap";
import axios from "axios";
import { ChevronLeft } from "react-bootstrap-icons";
import './ShowItem.css'

export default function ShowItem() {
  const { id } = useParams();
  const [item, setItem] = useState<any>(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    }).then(res => setItem(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!item) return <div className="p-5 text-center">Loading...</div>;

 
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB'); 
  };


  return (
    <Container >
      <div>
         <Link to="/dashboard" className="text-decoration-none text-dark d-inline-block">
            <div className="rounded-circle d-flex align-items-center justify-content-center borde-Color" 
                 style={{width: '40px', height: '40px', cursor:'pointer', border: '1px solid #ccc'}}>
                <ChevronLeft size={20}/>
            </div>
         </Link> 
      </div>
      <h1 className="fw-semibold display-5 text-start " style={{
         marginBottom:'40px',
         marginTop:'76px'
      }}>{item.name}</h1>

      <Row className="justify-content-center m-40 ">
         <Col md={8} className="d-flex justify-content-center">
            <Image 
                src={item.image_url} 
                onError={(e: any) => e.target.src = "/assets/images/image 2.png"}
                fluid 
                className="rounded" 
                style={{maxHeight: '400px', objectFit: 'contain'}} 
            />
         </Col>
      </Row>

      <div className="mt-5  ">
          <div className="d-flex justify-content-between flex-wrap ">
             <div>
                <span className="label-title fw-semibold">Price: </span>
                <span className="label-value fw-semibold">{item.price}$</span>
             </div>
             <div>
                <span className="label-title fw-semibold">Added At: </span>
                <span className="label-value fw-semibold">{formatDate(item.created_at)}</span>
             </div>
          </div>
          <div className="align">
              <span className="label-title fw-semibold">Updated At: </span>
              <span className="label-value fw-semibold">{formatDate(item.updated_at)}</span>
          </div>
      </div>
    </Container>
  );
}