import React, { useState } from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';

const initialBooks = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
    rating: '⭐⭐⭐⭐⭐',
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    rating: '⭐⭐⭐⭐⭐',
  },
  {
    title: '1984',
    author: 'George Orwell',
    cover: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=600',
    rating: '⭐⭐⭐⭐',
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600',
    rating: '⭐⭐⭐⭐⭐',
  },
  {
    title: 'Moby-Dick',
    author: 'Herman Melville',
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600',
    rating: '⭐⭐⭐⭐',
  },
  {
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    cover: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=600',
    rating: '⭐⭐⭐⭐',
  }
];

const galleryImages = [
  'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800', 
  'https://images.unsplash.com/photo-1563514258000-65c4ec4d1b11?auto=format&fit=crop&q=80&w=800', 
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800', 
  'https://images.unsplash.com/photo-1524311583145-d5593bd6dd6e?auto=format&fit=crop&q=80&w=800', 
];

function App() {
  // Nghiệp vụ 1: State cho tính năng tìm kiếm sách
  const [searchTerm, setSearchTerm] = useState('');
  
  // Nghiệp vụ 2: State cho việc quản lý Form liên hệ
  const [formData, setFormData] = useState({ name: '', email: '', book: '', message: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedContacts, setSubmittedContacts] = useState([]);

  // Xử lý Lọc sách theo từ khóa (Tiêu đề hoặc tên tác giả)
  const filteredBooks = initialBooks.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Xử lý thay đổi dữ liệu trong form
  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Xử lý khi nhấn nút Gửi (Submit Form)
  const handleSubmit = (e) => {
    e.preventDefault();
    // Thêm contact vừa nhập vào danh sách hiển thị
    setSubmittedContacts([...submittedContacts, { ...formData, id: Date.now() }]);

    // Giả lập gửi API thành công:
    setShowSuccess(true);
    setFormData({ name: '', email: '', book: '', message: '' }); // Đưa form về trống
    
    // Tự động tắt thông báo sau 5 giây
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <>
      {/* 1. Header (Navbar) */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold fs-4 text-info">
            <i className="bi bi-book-half me-2"></i>
            Dream Library
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto text-uppercase fw-semibold" style={{ fontSize: '0.9rem' }}>
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#intro">About</Nav.Link>
              <Nav.Link href="#books">Books</Nav.Link>
              <Nav.Link href="#gallery">Gallery</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 2. Hero Banner */}
      <div id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content fade-in p-4">
          <h1 className="display-3 fw-bold mb-3">Welcome to My Dream Library</h1>
          <p className="lead fs-3 font-monospace bg-info text-dark d-inline-block px-3 py-1 rounded shadow">Read. Imagine. Grow.</p>
          <br/>
          <Button variant="info" size="lg" className="mt-4 rounded-pill fw-bold text-dark" href="#books">
            Explore Collection
          </Button>
        </div>
      </div>

      {/* 3. Introduction to the Library */}
      <Container id="intro" className="my-5 pt-5 fade-in">
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <img 
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000" 
              alt="Library Interior" 
              className="img-fluid rounded featured-image-shadow"
            />
          </Col>
          <Col md={6} className="px-lg-5">
            <h2 className="mb-4 text-dark fw-bold position-relative">
              About Our Library
              <span style={{ display:'block', width:'60px', height:'4px', backgroundColor:'#17a2b8', marginTop:'10px', borderRadius:'2px'}}></span>
            </h2>
            <p className="text-secondary fs-5" style={{ lineHeight: '1.8' }}>
              <strong>Purpose:</strong> To cultivate a community driven by the love of reading and continuous learning.
            </p>
            <p className="text-secondary fs-5" style={{ lineHeight: '1.8' }}>
              <strong>Vision:</strong> To be a sanctuary of knowledge, creativity, and imagination for everyone.
            </p>
            <p className="text-secondary fs-5" style={{ lineHeight: '1.8' }}>
              <strong>Benefits:</strong> Students and community members get access to a vast collection of resources, peaceful study environments, state-of-the-art computers, and engaging workshops.
            </p>
          </Col>
        </Row>
      </Container>

      {/* 4. Featured Books Section với Nghiệp vụ Tìm Kiem */}
      <div id="books" className="bg-light py-5">
        <Container className="fade-in">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Featured Books</h2>
            <p className="text-muted">Handpicked favorites to spark your imagination.</p>
            
            {/* Thanh tìm kiếm dùng thư viện Bootstrap Inputs */}
            <Row className="justify-content-center mt-4">
              <Col md={6}>
                <InputGroup className="mb-3 shadow-sm rounded">
                  <InputGroup.Text className="bg-white border-end-0">
                    <i className="bi bi-search text-muted"></i>
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search for books by title or author..."
                    className="border-start-0 ps-0"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>
            </Row>

          </div>
          
          <Row className="g-4">
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book, index) => (
                <Col xs={12} sm={6} md={4} lg={4} key={index}>
                  <Card className="card-hover">
                    <Card.Img variant="top" src={book.cover} className="book-cover" />
                    <Card.Body className="d-flex flex-column text-center">
                      <Card.Title className="fw-bold">{book.title}</Card.Title>
                      <Card.Text className="text-muted mb-2 font-italic">{book.author}</Card.Text>
                      <div className="mt-auto">
                        <span className="text-warning fs-5">{book.rating}</span>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <Col className="text-center">
                <p className="text-danger fw-semibold">No books found matching "{searchTerm}"</p>
              </Col>
            )}
          </Row>
        </Container>
      </div>

      {/* 5. Reading Corner or Facilities */}
      <Container id="gallery" className="my-5 py-5 fade-in">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Facilities</h2>
          <p className="text-muted">Explore our state-of-the-art reading spaces and multimedia rooms.</p>
        </div>
        <Row className="g-4">
          {galleryImages.map((img, idx) => (
            <Col xs={12} sm={6} md={6} lg={3} key={idx}>
              <div className="gallery-container">
                <img src={img} alt={`Facility ${idx + 1}`} className="gallery-img" />
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* 6. Contact Form với Nghiệp vụ Validation và Gửi */}
      <div id="contact" className="bg-light py-5">
        <Container className="fade-in">
          <Row className="justify-content-center">
            <Col md={8} lg={6}>
              <div className="bg-white p-5 rounded shadow-sm">
                <h2 className="text-center fw-bold mb-4">Get in Touch</h2>
                
                {/* Hiển thị Alert khi submit thành công */}
                {showSuccess && (
                  <Alert variant="success" className="text-center fw-semibold">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Your message has been sent successfully!
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formName">
                    <Form.Label className="fw-semibold">Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="name"
                      placeholder="Enter your full name" 
                      required 
                      value={formData.name}
                      onChange={handleFormChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label className="fw-semibold">Email address</Form.Label>
                    <Form.Control 
                      type="email" 
                      name="email"
                      placeholder="name@example.com" 
                      required 
                      value={formData.email}
                      onChange={handleFormChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formFavoriteBook">
                    <Form.Label className="fw-semibold">Favorite Book</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="book"
                      placeholder="What's your all-time favorite read?" 
                      value={formData.book}
                      onChange={handleFormChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formMessage">
                    <Form.Label className="fw-semibold">Message</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      name="message"
                      rows={4} 
                      placeholder="Leave us a message..." 
                      required 
                      value={formData.message}
                      onChange={handleFormChange}
                    />
                  </Form.Group>

                  <Button variant="info" type="submit" className="w-100 fw-bold py-2 text-dark">
                    Submit Message
                  </Button>
                </Form>
              </div>
            </Col>
          </Row>

          {/* Hiển thị danh sách Liên hệ đã gửi (Góc nhìn Quản trị viên) */}
          {submittedContacts.length > 0 && (
            <Row className="justify-content-center mt-5">
              <Col md={10} lg={8}>
                <h3 className="text-center fw-bold mb-4">Received Messages (Admin View)</h3>
                <div className="bg-white p-4 rounded shadow-sm">
                  {submittedContacts.map((contact, idx) => (
                    <Card key={contact.id} className="mb-3 border-start border-4 border-info shadow-sm">
                      <Card.Body>
                        <Card.Title className="fw-bold fs-5 text-dark">
                          <i className="bi bi-person-circle me-2 text-secondary"></i>
                          {contact.name} 
                          <span className="text-muted fw-normal ms-2 fs-6">({contact.email})</span>
                        </Card.Title>
                        <Card.Subtitle className="mb-3 text-info fw-semibold">
                          <i className="bi bi-book me-2"></i> Favorite Book: {contact.book || 'N/A'}
                        </Card.Subtitle>
                        <Card.Text className="fst-italic text-secondary " style={{ borderLeft: '3px solid #eee', paddingLeft: '15px' }}>
                          "{contact.message}"
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              </Col>
            </Row>
          )}

        </Container>
      </div>

      {/* 7. Footer */}
      <footer className="bg-secondary text-white text-center py-5">
        <Container>
          <Row className="justify-content-center mb-4">
            <Col md={8}>
              <h4 className="fw-bold mb-3"><i className="bi bi-book-half me-2"></i>Dream Library</h4>
              <p className="mb-1"><i className="bi bi-geo-alt-fill me-2 text-info"></i>123 Imagination Way, Storybook City</p>
              <p className="mb-1"><i className="bi bi-telephone-fill me-2 text-info"></i>(123) 456-7890</p>
              <p className="mb-3"><i className="bi bi-envelope-fill me-2 text-info"></i>hello@dreamlibrary.org</p>
              
              <div className="mt-4">
                <a href="#" className="social-link" title="Goodreads"><i className="bi bi-book"></i></a>
                <a href="#" className="social-link" title="Facebook"><i className="bi bi-facebook"></i></a>
                <a href="#" className="social-link" title="Email"><i className="bi bi-envelope"></i></a>
              </div>
            </Col>
          </Row>
          <hr className="border-secondary" style={{ opacity: 0.2 }} />
          <p className="mb-0 small text-light opacity-75">&copy; {new Date().getFullYear()} My Dream Library. Built with React & Component Library.</p>
        </Container>
      </footer>
    </>
  );
}

export default App;
