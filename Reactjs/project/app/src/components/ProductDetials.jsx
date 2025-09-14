import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import LoadingSpinner from "./LoadingSpinner";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <LoadingSpinner />; // ✅ use the reusable spinner
  }
  if (!product) return <h5>Product not found</h5>;

  const inStock = product.rating.count > 0;

  return (
    <Card className="mt-4">
      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: "400px", objectFit: "contain" }}
      />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text>
          <strong>Price:</strong> ${product.price}
        </Card.Text>
        <Card.Text>
          <strong>Rating:</strong> ⭐ {product.rating.rate} (
          {product.rating.count} reviews)
        </Card.Text>
        <Card.Text>
          <strong>Status:</strong>{" "}
          {inStock ? "Available" : "Out of Stock"}
        </Card.Text>

        {inStock && (
          <Button
            variant="primary"
            onClick={() => addToCart(product)}
            className="me-2"
          >
            Add to Cart
          </Button>
        )}
        <Button
        variant="success"
        className="me-2"
        >Buy now</Button>
        <Button as={Link} to="/" variant="secondary">
          Back to Home
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductDetails;
