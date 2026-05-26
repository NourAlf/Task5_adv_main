import { Col, Container, Row } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import type { User } from "../../Interfaces/Interfaces";

export default function Root() {
    const user: User = JSON.parse(localStorage.getItem("user") || "{}");
    
    return (
        <Container fluid className="vh-100 overflow-hidden p-0 bg-light">
            <Row className="h-100 g-0">
                <Col xs="auto" className="h-100">
                    <Sidebar user={user} />
                </Col>
                <Col className="h-100 overflow-y-auto p-3 p-md-4 p-lg-4">
                    <Outlet />
                </Col>
                
            </Row>
        </Container>
    );
}