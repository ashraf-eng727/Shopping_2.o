import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <Container className="py-5">
      <h2 className="mb-4 text-center">About Us</h2>
      <Row className="mb-4">
        <Col md={6}>
          <p className="fs-5">
            At <strong>EShop</strong>, our mission is to make online shopping simple, affordable, and enjoyable.  
            We provide a wide range of high-quality products from trusted brands and ensure our customers always
            get the best deals.
          </p>
          <p className="fs-5">
            Since our launch, we’ve been committed to excellent service, fast shipping, and customer satisfaction.  
            Whether you’re looking for the latest smartphone, a stylish watch, or essential accessories, EShop has you covered.
          </p>
        </Col>
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <Card.Body>
              <h4 className="mb-3">Our Values</h4>
              <ul>
                <li>✅ Quality Products</li>
                <li>🚚 Fast Delivery</li>
                <li>💳 Secure Payments</li>
                <li>📞 24/7 Customer Support</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col className="text-center">
          <h5>Contact Us</h5>
          <p>Email: support@myshop.com | Phone: +44 43210</p>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
