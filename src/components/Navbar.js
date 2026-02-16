import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlane, FaHotel, FaBus, FaUtensils, FaUser, FaSignOutAlt } from 'react-icons/fa';
import styled from 'styled-components';

const NavbarContainer = styled.nav`
  background-color: #1e1e1e;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  padding: 1rem 0;
`;

const NavInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  color: #6c63ff;
  display: flex;
  align-items: center;
  text-decoration: none;
  
  &:hover {
    color: #5a52d5;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
  
  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background: #1e1e1e;
    padding: 1rem;
    box-shadow: 0 10px 10px rgba(0, 0, 0, 0.3);
    z-index: 100;
  }
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  color: #ffffff;
  padding: 0.5rem;
  border-radius: 5px;
  transition: all 0.2s ease;
  text-decoration: none;
  
  &:hover {
    color: #6c63ff;
    background-color: rgba(108, 99, 255, 0.1);
  }
  
  &.active {
    color: #6c63ff;
    background-color: rgba(108, 99, 255, 0.1);
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #ffffff;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const RegisterButton = styled(NavLink)`
  background-color: #6c63ff;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  
  &:hover {
    background-color: #5a52d5;
    color: white;
  }
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  
  // Mock authentication state - replace with actual auth logic
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const handleLogout = () => {
    // Add logout logic here
    setIsLoggedIn(false);
    navigate('/');
  };
  
  return (
    <NavbarContainer>
      <div className="container">
        <NavInner>
          <Logo to="/">
            <span>TravelEase</span>
          </Logo>
          
          <MenuButton onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? '✕' : '☰'}
          </MenuButton>
          
          <NavLinks isOpen={isOpen}>
            <NavLink to="/flights">
              <FaPlane /> Flights
            </NavLink>
            <NavLink to="/hotels">
              <FaHotel /> Hotels
            </NavLink>
            <NavLink to="/buses">
              <FaBus /> Buses
            </NavLink>
            <NavLink to="/food">
              <FaUtensils /> Food
            </NavLink>
            
            {isLoggedIn ? (
              <>
                <NavLink to="/booking-status">
                  My Bookings
                </NavLink>
                <NavLink to="/" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </NavLink>
              </>
            ) : (
              <AuthButtons>
                <NavLink to="/login">
                  <FaUser /> Login
                </NavLink>
                <RegisterButton to="/register">
                  Register
                </RegisterButton>
              </AuthButtons>
            )}
          </NavLinks>
        </NavInner>
      </div>
    </NavbarContainer>
  );
};

export default Navbar;
