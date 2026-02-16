import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPlane, FaHotel, FaBus, FaUtensils } from 'react-icons/fa';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: #121212;
  color: #fff;
  padding: 3rem 0 1rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
  color: #fff;
`;

const FooterLink = styled(Link)`
  color: #b3b3b3;
  margin-bottom: 0.8rem;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  
  &:hover {
    color: #6c63ff;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialIcon = styled.a`
  color: #fff;
  font-size: 1.5rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: #6c63ff;
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #b3b3b3;
  font-size: 0.9rem;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <div className="container">
        <FooterGrid>
          <FooterColumn>
            <FooterTitle>TravelEase</FooterTitle>
            <p style={{ color: '#b3b3b3', marginBottom: '1rem' }}>
              Your one-stop solution for all travel and food needs. Book flights, hotels, buses, and order food with ease.
            </p>
            <SocialLinks>
              <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </SocialIcon>
              <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </SocialIcon>
              <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </SocialIcon>
              <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </SocialIcon>
            </SocialLinks>
          </FooterColumn>
          
          <FooterColumn>
            <FooterTitle>Quick Links</FooterTitle>
            <FooterLink to="/flights">
              <FaPlane /> Flights
            </FooterLink>
            <FooterLink to="/rooms">
              <FaHotel /> Hotels
            </FooterLink>
            <FooterLink to="/buses">
              <FaBus /> Buses
            </FooterLink>
            <FooterLink to="/food">
              <FaUtensils /> Food
            </FooterLink>
          </FooterColumn>
          
          <FooterColumn>
            <FooterTitle>Support</FooterTitle>
            <FooterLink to="/faq">FAQ</FooterLink>
            <FooterLink to="/contact">Contact Us</FooterLink>
            <FooterLink to="/terms">Terms & Conditions</FooterLink>
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
          </FooterColumn>
          
          <FooterColumn>
            <FooterTitle>Contact Info</FooterTitle>
            <p style={{ color: '#b3b3b3', marginBottom: '0.8rem' }}>
              1234 Travel Street
            </p>
            <p style={{ color: '#b3b3b3', marginBottom: '0.8rem' }}>
              City, State 12345
            </p>
            <p style={{ color: '#b3b3b3', marginBottom: '0.8rem' }}>
              Email: info@travelease.com
            </p>
            <p style={{ color: '#b3b3b3', marginBottom: '0.8rem' }}>
              Phone: +1 (123) 456-7890
            </p>
          </FooterColumn>
        </FooterGrid>
        
        <Copyright>
          &copy; {new Date().getFullYear()} TravelEase. All rights reserved.
        </Copyright>
      </div>
    </FooterContainer>
  );
};

export default Footer;
