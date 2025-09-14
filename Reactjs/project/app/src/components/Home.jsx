import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Container className="text-center py-5">
      <Row className="align-items-center">
        <Col md={6} className="mb-4">
          <img
            src="/images/shopping-banner.avif"
            alt="Shopping Banner"
            style={{ width: "100%", borderRadius: "15px" }}
          />
        </Col>
        <Col md={6}>
          <h1>Welcome to <span className="text-primary">EShop</span></h1>
          <p className="lead mt-3">
            Discover the latest gadgets, electronics, and accessories at unbeatable prices.  
            Shop with confidence and enjoy fast delivery, easy returns, and excellent customer support.
          </p>
          <Button as={Link} to="/products" variant="primary" size="lg" className="mt-3">
            Shop Now
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
