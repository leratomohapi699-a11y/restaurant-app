import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const Home = () => {
  const features = [
    {
      icon: '🔍',
      title: 'Discover Restaurants',
      description: 'Explore curated dining spots with authentic reviews from food lovers like you.',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      buttonText: 'Explore Now',
      link: '/restaurants'
    },
    {
      icon: '📝',
      title: 'Share Experiences',
      description: 'Rate your dining experiences and help others discover amazing food places.',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      buttonText: 'Write Review',
      link: '/restaurants'
    },
    {
      icon: '🏪',
      title: 'Add New Spots',
      description: 'Found a hidden gem? Share it with the community and build your food reputation.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      buttonText: 'Add Restaurant',
      link: '/add-restaurant'
    }
  ];

  const stats = [
    { number: '500+', label: 'Restaurants' },
    { number: '2,000+', label: 'Reviews' },
    { number: '4.8', label: 'Average Rating' },
    { number: '99%', label: 'Satisfied Users' }
  ];

  // All styles defined as JavaScript objects
  const styles = {
    homePage: {
      overflowX: 'hidden'
    },
    heroSection: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overflow: 'hidden'
    },
    heroBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                  radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                  radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)`,
      animation: 'float 6s ease-in-out infinite'
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.3)',
      backdropFilter: 'blur(10px)'
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      color: 'white',
      textAlign: 'center'
    },
    heroTitle: {
      fontSize: '4.5rem',
      fontWeight: 800,
      lineHeight: 1.1,
      marginBottom: '1.5rem',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
    },
    titleGradient: {
      background: 'linear-gradient(45deg, #fff, #f0f0f0)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    titleUnderline: {
      position: 'relative',
      display: 'inline-block'
    },
    titleUnderlineAfter: {
      content: '""',
      position: 'absolute',
      bottom: '-10px',
      left: 0,
      width: '100%',
      height: '8px',
      background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
      borderRadius: '4px',
      animation: 'underlineWave 2s ease-in-out infinite'
    },
    heroSubtitle: {
      fontSize: '1.4rem',
      marginBottom: '2.5rem',
      opacity: 0.9,
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto',
      lineHeight: 1.6
    },
    heroButtons: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    heroBtn: {
      padding: '1rem 2rem',
      borderRadius: '50px',
      fontWeight: 600,
      fontSize: '1.1rem',
      transition: 'all 0.3s ease',
      border: 'none',
      textDecoration: 'none'
    },
    primaryBtn: {
      background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
      color: 'white',
      boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)'
    },
    secondaryBtn: {
      border: '2px solid white',
      background: 'transparent',
      color: 'white'
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 2
    },
    scrollArrow: {
      width: '30px',
      height: '50px',
      border: '2px solid white',
      borderRadius: '15px',
      position: 'relative'
    },
    scrollArrowAfter: {
      content: '""',
      position: 'absolute',
      top: '8px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '4px',
      height: '8px',
      background: 'white',
      borderRadius: '2px',
      animation: 'scrollBounce 2s infinite'
    },
    statsSection: {
      padding: '5rem 0',
      background: '#f8f9fa'
    },
    statCard: {
      textAlign: 'center',
      padding: '2rem 1rem',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s ease'
    },
    statNumber: {
      fontSize: '3rem',
      fontWeight: 800,
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '0.5rem'
    },
    statLabel: {
      fontSize: '1.1rem',
      color: '#6c757d',
      fontWeight: 600
    },
    featuresSection: {
      padding: '6rem 0',
      background: 'white'
    },
    sectionTitle: {
      fontSize: '3rem',
      fontWeight: 800,
      marginBottom: '1rem',
      background: 'linear-gradient(135deg, #2c3e50, #3498db)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      textAlign: 'center'
    },
    sectionSubtitle: {
      fontSize: '1.3rem',
      color: '#6c757d',
      maxWidth: '600px',
      margin: '0 auto',
      textAlign: 'center'
    },
    featureCard: {
      border: 'none',
      borderRadius: '25px',
      padding: '2rem 1.5rem',
      textAlign: 'center',
      background: 'white',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
      height: '100%'
    },
    featureCardBefore: {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '5px'
    },
    featureIcon: {
      fontSize: '4rem',
      marginBottom: '1.5rem',
      display: 'inline-block',
      animation: 'iconFloat 3s ease-in-out infinite'
    },
    featureTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      marginBottom: '1rem',
      color: '#2c3e50'
    },
    featureDescription: {
      color: '#6c757d',
      lineHeight: 1.6,
      marginBottom: '1.5rem'
    },
    featureBtn: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      border: 'none',
      borderRadius: '25px',
      padding: '0.75rem 2rem',
      fontWeight: 600,
      transition: 'all 0.3s ease',
      color: 'white',
      textDecoration: 'none',
      display: 'inline-block'
    },
    ctaSection: {
      padding: '6rem 0',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      textAlign: 'center'
    },
    ctaTitle: {
      fontSize: '3rem',
      fontWeight: 800,
      marginBottom: '1.5rem',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
    },
    ctaSubtitle: {
      fontSize: '1.3rem',
      marginBottom: '2.5rem',
      opacity: 0.9,
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    ctaButtons: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    ctaBtn: {
      padding: '1rem 2rem',
      borderRadius: '50px',
      fontWeight: 600,
      fontSize: '1.1rem',
      transition: 'all 0.3s ease',
      border: 'none'
    },
    primaryCta: {
      background: 'linear-gradient(45deg, #ff6b6b, #ffd93d)',
      color: 'white',
      boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)'
    },
    floatingActions: {
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      zIndex: 1000
    },
    floatingBtn: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      border: 'none',
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
      transition: 'all 0.3s ease',
      textDecoration: 'none'
    },
    addBtn: {
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      color: 'white'
    },
    exploreBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    }
  };

  // Add CSS animations to head
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      
      @keyframes underlineWave {
        0%, 100% { transform: translateX(-50%) scaleX(1); }
        50% { transform: translateX(-50%) scaleX(1.1); }
      }
      
      @keyframes scrollBounce {
        0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
        40% { transform: translateX(-50%) translateY(-10px); }
        60% { transform: translateX(-50%) translateY(-5px); }
      }
      
      @keyframes iconFloat {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-10px) rotate(5deg); }
      }
      
      .hover-lift:hover {
        transform: translateY(-5px) !important;
      }
      
      .hover-shadow:hover {
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2) !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={styles.homePage}>
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.heroBackground}></div>
        <div style={styles.heroOverlay}></div>
        <Container>
          <Row className="align-items-center min-vh-100">
            <Col lg={8} className="mx-auto">
              <div style={styles.heroContent}>
                <h1 style={styles.heroTitle}>
                  <span style={styles.titleGradient}>Savor Every</span>
                  <br />
                  <span style={styles.titleUnderline}>
                    Moment
                    <span style={styles.titleUnderlineAfter}></span>
                  </span>
                </h1>
                <p style={styles.heroSubtitle}>
                  Discover, review, and share unforgettable dining experiences. 
                  Join our community of food enthusiasts exploring the best restaurants around.
                </p>
                <div style={styles.heroButtons}>
                  <Button 
                    as={Link} 
                    to="/restaurants" 
                    style={{...styles.heroBtn, ...styles.primaryBtn}}
                    size="lg"
                    className="hover-lift hover-shadow"
                  >
                    🍽️ Explore Restaurants
                  </Button>
                  <Button 
                    as={Link} 
                    to="/add-restaurant" 
                    style={{...styles.heroBtn, ...styles.secondaryBtn}}
                    size="lg"
                    variant="outline-light"
                    className="hover-lift"
                  >
                    ➕ Add Your Spot
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        
        {/* Scroll Indicator */}
        <div style={styles.scrollIndicator}>
          <div style={styles.scrollArrow}>
            <span style={styles.scrollArrowAfter}></span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <Container>
          <Row className="g-4">
            {stats.map((stat, index) => (
              <Col lg={3} md={6} key={index}>
                <div 
                  style={styles.statCard}
                  className="hover-lift"
                >
                  <div style={styles.statNumber}>{stat.number}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 style={styles.sectionTitle}>Why Food Lovers Choose Us</h2>
              <p style={styles.sectionSubtitle}>
                Everything you need to discover amazing dining experiences
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col lg={4} md={6} key={index}>
                <Card 
                  style={{
                    ...styles.featureCard,
                    '--card-gradient': feature.gradient
                  }}
                  className="hover-lift hover-shadow"
                >
                  <div style={{...styles.featureCardBefore, background: feature.gradient}}></div>
                  <div style={styles.featureIcon}>
                    {feature.icon}
                  </div>
                  <Card.Body>
                    <Card.Title style={styles.featureTitle}>{feature.title}</Card.Title>
                    <Card.Text style={styles.featureDescription}>
                      {feature.description}
                    </Card.Text>
                    <Button 
                      as={Link} 
                      to={feature.link}
                      style={styles.featureBtn}
                      className="hover-lift"
                    >
                      {feature.buttonText}
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h2 style={styles.ctaTitle}>Ready to Share Your Food Journey?</h2>
              <p style={styles.ctaSubtitle}>
                Join thousands of food enthusiasts discovering and sharing their favorite dining spots.
              </p>
              <div style={styles.ctaButtons}>
                <Button 
                  as={Link} 
                  to="/add-restaurant" 
                  style={{...styles.ctaBtn, ...styles.primaryCta}}
                  size="lg"
                  className="hover-lift hover-shadow"
                >
                  Start Sharing Now
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Floating Action Buttons */}
      <div style={styles.floatingActions}>
        <Button 
          as={Link} 
          to="/add-restaurant" 
          style={{...styles.floatingBtn, ...styles.addBtn}}
          className="hover-lift hover-shadow"
          title="Add Restaurant"
        >
          ➕
        </Button>
        <Button 
          as={Link} 
          to="/restaurants" 
          style={{...styles.floatingBtn, ...styles.exploreBtn}}
          className="hover-lift hover-shadow"
          title="Explore"
        >
          🔍
        </Button>
      </div>
    </div>
  );
};

export default Home;