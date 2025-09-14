import React, { useEffect, useState } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner"; // ✅ import reusable spinner

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <LoadingSpinner />; // ✅ use the reusable spinner
  }

  return (
    <Row>
      {products.map((product) => (
        <Col key={product.id} sm={12} md={6} lg={4} className="mt-4">
          <Card>
            <Card.Img
              variant="top"
              src={product.image}
              style={{ height: "250px", objectFit: "contain" }}
            />
            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
              <Card.Text>${product.price}</Card.Text>
              <Button as={Link} to={`/products/${product.id}`} variant="info">
                View More
              </Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default Products;
