import React,{useState} from "react";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";


function AppNavbar({ cartCount }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Navbar
  style={{ backgroundColor: "#0288D1" }}
  variant="dark"
  expand="lg"
  className="py-3"
  fixed="top"
  expanded={expanded}
  onToggle={() => setExpanded(!expanded)}
>
  

      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/images/logo.png"
            alt="logo"
            width="60"
            height="60"
            className="d-inline-block align-top me-2"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" title="Home" className="fw-bold " onClick={() => setExpanded(false)}>
              EShop
            </Nav.Link>
            <Nav.Link as={Link} to="/products" onClick={() => setExpanded(false)}>
              Products
            </Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={() => setExpanded(false)}>
              About
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/cart" onClick={() => setExpanded(false)}>
              Cart{" "}
              {cartCount > 0 && (
                <Badge bg="danger" pill>
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
            <Nav.Link as={Link} to="/signup" onClick={() => setExpanded(false)}>
              Sign Up
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
