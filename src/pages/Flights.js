import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { FaPlane, FaSearch, FaCalendarAlt } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2rem 0;
`;

const Hero = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1774&q=80');
  background-size: cover;
  background-position: center;
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  text-align: center;
  margin-bottom: 2rem;
  border-radius: 10px;
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  max-width: 600px;
`;

const SearchForm = styled.form`
  background-color: #1e1e1e;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  margin-bottom: 2rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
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

const ResultsContainer = styled.div`
  margin-top: 2rem;
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ResultsTitle = styled.h2`
  font-size: 1.5rem;
  color: white;
`;

const ResultsCount = styled.span`
  color: #b3b3b3;
`;

const FlightCard = styled.div`
  background-color: #1e1e1e;
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AirlineInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-right: 1rem;
  border-right: 1px solid #333;
  
  @media (max-width: 768px) {
    border-right: none;
    border-bottom: 1px solid #333;
    padding-right: 0;
    padding-bottom: 1rem;
  }
`;

const AirlineName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: white;
`;

const FlightNumber = styled.p`
  color: #b3b3b3;
  font-size: 0.9rem;
`;

const FlightInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const FlightRoute = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const CityTime = styled.div`
  display: flex;
  flex-direction: column;
`;

const City = styled.span`
  font-weight: 600;
  font-size: 1.1rem;
  color: white;
`;

const Time = styled.span`
  color: #b3b3b3;
`;

const FlightDuration = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 1.5rem;
`;

const Duration = styled.span`
  font-size: 0.9rem;
  color: #b3b3b3;
`;

const DurationLine = styled.div`
  width: 100%;
  height: 2px;
  background-color: #333;
  position: relative;
  margin: 0.5rem 0;
  
  &::before, &::after {
    content: '';
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #6c63ff;
    top: -2px;
  }
  
  &::before {
    left: 0;
  }
  
  &::after {
    right: 0;
  }
`;

const FlightDate = styled.div`
  color: #b3b3b3;
  font-size: 0.9rem;
`;

const PriceAction = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-left: 1rem;
  border-left: 1px solid #333;
  
  @media (max-width: 768px) {
    border-left: none;
    border-top: 1px solid #333;
    padding-left: 0;
    padding-top: 1rem;
  }
`;

const Price = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #6c63ff;
  margin-bottom: 1rem;
`;

const BookButton = styled(Button)`
  width: 100%;
`;

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/flights/search');
      const data = await response.json();
      
      setFlights(data);
      setSearchPerformed(true);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch flights. Please try again.');
      setLoading(false);
    }
  };
  
  const handleBooking = (flightId) => {
    toast.success(`Flight booked successfully! Booking ID: ${flightId}`);
  };
  
  return (
    <PageContainer>
      <div className="container">
        <Hero>
          <HeroTitle>Find Your Perfect Flight</HeroTitle>
          <HeroSubtitle>
            Search and compare flights from hundreds of airlines to find the best deals
          </HeroSubtitle>
        </Hero>
        
        <SearchForm onSubmit={handleSearch}>
          <FormRow>
            <FormGroup>
              <Label>From</Label>
              <Input type="text" placeholder="City or Airport" defaultValue="Delhi" />
            </FormGroup>
            
            <FormGroup>
              <Label>To</Label>
              <Input type="text" placeholder="City or Airport" defaultValue="Mumbai" />
            </FormGroup>
            
            <FormGroup>
              <Label>Departure Date</Label>
              <Input type="date" defaultValue="2025-03-15" />
            </FormGroup>
            
            <FormGroup>
              <Label>Return Date (Optional)</Label>
              <Input type="date" />
            </FormGroup>
          </FormRow>
          
          <FormRow>
            <FormGroup>
              <Label>Passengers</Label>
              <Select defaultValue="1">
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5">5+ Passengers</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <Label>Class</Label>
              <Select defaultValue="economy">
                <option value="economy">Economy</option>
                <option value="premium_economy">Premium Economy</option>
                <option value="business">Business</option>
                <option value="first">First Class</option>
              </Select>
            </FormGroup>
            
            <FormGroup style={{ alignSelf: 'flex-end' }}>
              <Button type="submit" disabled={loading}>
                <FaSearch /> {loading ? 'Searching...' : 'Search Flights'}
              </Button>
            </FormGroup>
          </FormRow>
        </SearchForm>
        
        {searchPerformed && (
          <ResultsContainer>
            <ResultsHeader>
              <ResultsTitle>Flight Results</ResultsTitle>
              <ResultsCount>{flights.length} flights found</ResultsCount>
            </ResultsHeader>
            
            {flights.map((flight) => (
              <FlightCard key={flight._id}>
                <AirlineInfo>
                  <AirlineName>{flight.airline}</AirlineName>
                  <FlightNumber>{flight.flightNumber}</FlightNumber>
                </AirlineInfo>
                
                <FlightInfo>
                  <FlightRoute>
                    <CityTime>
                      <City>{flight.departureCity}</City>
                      <Time>{flight.departureTime}</Time>
                    </CityTime>
                    
                    <FlightDuration>
                      <Duration>{flight.duration}</Duration>
                      <DurationLine />
                      <FaPlane style={{ color: '#6c63ff' }} />
                    </FlightDuration>
                    
                    <CityTime>
                      <City>{flight.arrivalCity}</City>
                      <Time>{flight.arrivalTime}</Time>
                    </CityTime>
                  </FlightRoute>
                  
                  <FlightDate>
                    <FaCalendarAlt style={{ marginRight: '0.5rem' }} />
                    {flight.date}
                  </FlightDate>
                </FlightInfo>
                
                <PriceAction>
                  <Price>₹{flight.price}</Price>
                  <BookButton onClick={() => handleBooking(flight._id)}>
                    Book Now
                  </BookButton>
                </PriceAction>
              </FlightCard>
            ))}
          </ResultsContainer>
        )}
      </div>
    </PageContainer>
  );
};

export default Flights;
