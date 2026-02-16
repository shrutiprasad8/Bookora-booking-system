import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlane, FaHotel, FaBus, FaUtensils, FaArrowRight, FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUser } from 'react-icons/fa';
import styled from 'styled-components';

const HeroSection = styled.section`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1488085061387-422e29b40080?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1931&q=80') no-repeat center center;
  background-size: cover;
  height: 70vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  padding: 0 1rem;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  max-width: 700px;
  margin-bottom: 2rem;
`;

const SearchContainer = styled.div`
  background: #1e1e1e;
  border-radius: 10px;
  padding: 2rem;
  width: 100%;
  max-width: 900px;
  margin-top: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
`;

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #333;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    flex-wrap: wrap;
  }
`;

const Tab = styled.button`
  padding: 0.75rem 1.5rem;
  background: ${({ active }) => (active ? '#6c63ff' : 'transparent')};
  color: ${({ active }) => (active ? 'white' : '#b3b3b3')};
  border: none;
  border-radius: 5px 5px 0 0;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ active }) => (active ? '#6c63ff' : 'rgba(108, 99, 255, 0.1)')};
    color: ${({ active }) => (active ? 'white' : '#6c63ff')};
  }
  
  @media (max-width: 768px) {
    flex: 1;
    min-width: 120px;
  }
`;

const SearchForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #b3b3b3;
`;

const Input = styled.input`
  padding: 0.75rem;
  border-radius: 5px;
  border: 1px solid #333;
  background-color: #2a2a2a;
  color: white;
  
  &:focus {
    outline: none;
    border-color: #6c63ff;
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border-radius: 5px;
  border: 1px solid #333;
  background-color: #2a2a2a;
  color: white;
  
  &:focus {
    outline: none;
    border-color: #6c63ff;
  }
`;

const Button = styled.button`
  background-color: #6c63ff;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #5a52d5;
  }
`;

const ServicesSection = styled.section`
  padding: 5rem 0;
  background-color: #121212;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  color: white;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: #6c63ff;
  }
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ServiceCard = styled.div`
  background: #1e1e1e;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
  }
`;

const ServiceImage = styled.div`
  height: 200px;
  background-size: cover;
  background-position: center;
`;

const ServiceContent = styled.div`
  padding: 1.5rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
`;

const ServiceDescription = styled.p`
  color: #b3b3b3;
  margin-bottom: 1.5rem;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #6c63ff;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  font-weight: 500;
  transition: background-color 0.3s ease;
  text-decoration: none;
  
  &:hover {
    background-color: #5a52d5;
    color: white;
  }
`;

const CTASection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), 
              url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1721&q=80') no-repeat center center;
  background-size: cover;
  text-align: center;
  color: white;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const CTASubtitle = styled.p`
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto 2rem auto;
  color: #b3b3b3;
`;

const Home = () => {
  const [activeTab, setActiveTab] = useState('flights');
  const navigate = useNavigate();
  
  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/${activeTab}`);
  };
  
  const renderSearchForm = () => {
    switch (activeTab) {
      case 'flights':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>From</Label>
                <Input type="text" placeholder="City or Airport" />
              </FormGroup>
              <FormGroup>
                <Label>To</Label>
                <Input type="text" placeholder="City or Airport" />
              </FormGroup>
              <FormGroup>
                <Label>Departure</Label>
                <Input type="date" />
              </FormGroup>
              <FormGroup>
                <Label>Return (Optional)</Label>
                <Input type="date" />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Passengers</Label>
                <Select>
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4+ Passengers</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Class</Label>
                <Select>
                  <option value="economy">Economy</option>
                  <option value="business">Business</option>
                  <option value="first">First Class</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Flights
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      case 'hotels':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>Destination</Label>
                <Input type="text" placeholder="City or Hotel" />
              </FormGroup>
              <FormGroup>
                <Label>Check-in</Label>
                <Input type="date" />
              </FormGroup>
              <FormGroup>
                <Label>Check-out</Label>
                <Input type="date" />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Guests</Label>
                <Select>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Room Type</Label>
                <Select>
                  <option value="any">Any Type</option>
                  <option value="standard">Standard</option>
                  <option value="deluxe">Deluxe</option>
                  <option value="suite">Suite</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Hotels
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      case 'buses':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>From</Label>
                <Input type="text" placeholder="Departure City" />
              </FormGroup>
              <FormGroup>
                <Label>To</Label>
                <Input type="text" placeholder="Arrival City" />
              </FormGroup>
              <FormGroup>
                <Label>Travel Date</Label>
                <Input type="date" />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Passengers</Label>
                <Select>
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4+ Passengers</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Bus Type</Label>
                <Select>
                  <option value="any">Any Type</option>
                  <option value="ac">AC</option>
                  <option value="sleeper">Sleeper</option>
                  <option value="semi_sleeper">Semi-Sleeper</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Buses
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      case 'food':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>Location</Label>
                <Input type="text" placeholder="Enter your location" />
              </FormGroup>
              <FormGroup>
                <Label>Cuisine</Label>
                <Select>
                  <option value="any">Any Cuisine</option>
                  <option value="north_indian">North Indian</option>
                  <option value="south_indian">South Indian</option>
                  <option value="chinese">Chinese</option>
                  <option value="italian">Italian</option>
                </Select>
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Sort By</Label>
                <Select>
                  <option value="rating">Rating</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Food
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      default:
        return null;
    }
  };
  
  return (
    <>
      <HeroSection>
        <HeroTitle></HeroTitle>
        <HeroSubtitle>
          </HeroSubtitle>
        <SearchContainer>
          <TabContainer>
            <Tab 
              active={activeTab === 'flights'} 
              onClick={() => setActiveTab('flights')}
            >
              <FaPlane /> Flights
            </Tab>
            <Tab 
              active={activeTab === 'hotels'} 
              onClick={() => setActiveTab('hotels')}
            >
              <FaHotel /> Hotels
            </Tab>
            <Tab 
              active={activeTab === 'buses'} 
              onClick={() => setActiveTab('buses')}
            >
              <FaBus /> Buses
            </Tab>
            <Tab 
              active={activeTab === 'food'} 
              onClick={() => setActiveTab('food')}
            >
              <FaUtensils /> Food
            </Tab>
          </TabContainer>
          {renderSearchForm()}
        </SearchContainer>
      </HeroSection>
      
      <ServicesSection>
        <div className="container">
          <SectionTitle>Our Services</SectionTitle>
          <ServicesGrid>
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaPlane /> Flight Booking</ServiceTitle>
                <ServiceDescription>
                  Find and book the best flights at competitive prices. Compare airlines and get the best deals.
                </ServiceDescription>
                <CTAButton to="/flights">
                  Book Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
            
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1970&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaHotel /> Hotel Booking</ServiceTitle>
                <ServiceDescription>
                  Find the perfect accommodation for your stay. Choose from a wide range of hotels, resorts, and more.
                </ServiceDescription>
                <CTAButton to="/hotels">
                  Book Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
            
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1969&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaBus /> Bus Booking</ServiceTitle>
                <ServiceDescription>
                  Book bus tickets for your journey. Find the most convenient routes and schedules.
                </ServiceDescription>
                <CTAButton to="/buses">
                  Book Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
            
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaUtensils /> Food Ordering</ServiceTitle>
                <ServiceDescription>
                  Order delicious food from the best restaurants. Get it delivered to your location.
                </ServiceDescription>
                <CTAButton to="/food">
                  Order Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
          </ServicesGrid>
        </div>
      </ServicesSection>
      
      <CTASection>
        <div className="container">
          <CTATitle>Ready to start your journey?</CTATitle>
          <CTASubtitle>Sign up now and get exclusive deals on your first booking!</CTASubtitle>
          <CTAButton to="/register">
            Get Started <FaArrowRight />
          </CTAButton>
        </div>
      </CTASection>
    </>
  );
};

export default Home;
