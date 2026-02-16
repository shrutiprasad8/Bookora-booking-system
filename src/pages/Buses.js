import React, { useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { FaSearch, FaCalendarAlt, FaBus, FaClock, FaMapMarkerAlt, FaChair } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2rem 0;
`;

const Hero = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80');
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

const BusCard = styled.div`
  background-color: #1e1e1e;
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const BusHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #333;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const BusOperator = styled.div`
  display: flex;
  flex-direction: column;
`;

const OperatorName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: white;
`;

const BusType = styled.span`
  color: #b3b3b3;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BusNumber = styled.span`
  color: #b3b3b3;
  font-size: 0.9rem;
`;

const BusDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const DetailLabel = styled.span`
  color: #b3b3b3;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const DetailValue = styled.span`
  color: white;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BusRoute = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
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

const BusDuration = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 1.5rem;
  
  @media (max-width: 768px) {
    flex-direction: row;
    margin: 0;
    width: 100%;
    justify-content: space-between;
  }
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
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const BusFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #333;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const BusSeats = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.available > 5 ? '#4caf50' : '#ff9800'};
`;

const BusPrice = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const Price = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #6c63ff;
`;

const Buses = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/buses/search');
      const data = await response.json();
      
      setBuses(data);
      setSearchPerformed(true);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch buses. Please try again.');
      setLoading(false);
    }
  };
  
  const handleBooking = (busId) => {
    toast.success(`Bus ticket booked successfully! Booking ID: ${busId}`);
  };
  
  return (
    <PageContainer>
      <div className="container">
        <Hero>
          <HeroTitle>Book Bus Tickets</HeroTitle>
          <HeroSubtitle>
            Find and book bus tickets for your journey with comfort and convenience
          </HeroSubtitle>
        </Hero>
        
        <SearchForm onSubmit={handleSearch}>
          <FormRow>
            <FormGroup>
              <Label>From</Label>
              <Input type="text" placeholder="Departure City" defaultValue="Delhi" />
            </FormGroup>
            
            <FormGroup>
              <Label>To</Label>
              <Input type="text" placeholder="Arrival City" defaultValue="Jaipur" />
            </FormGroup>
            
            <FormGroup>
              <Label>Travel Date</Label>
              <Input type="date" defaultValue="2025-03-15" />
            </FormGroup>
          </FormRow>
          
          <FormRow>
            <FormGroup>
              <Label>Bus Type</Label>
              <Select defaultValue="any">
                <option value="any">Any Type</option>
                <option value="ac">AC</option>
                <option value="non_ac">Non-AC</option>
                <option value="sleeper">Sleeper</option>
                <option value="semi_sleeper">Semi-Sleeper</option>
              </Select>
            </FormGroup>
            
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
            
            <FormGroup style={{ alignSelf: 'flex-end' }}>
              <Button type="submit" disabled={loading}>
                <FaSearch /> {loading ? 'Searching...' : 'Search Buses'}
              </Button>
            </FormGroup>
          </FormRow>
        </SearchForm>
        
        {searchPerformed && (
          <ResultsContainer>
            <ResultsHeader>
              <ResultsTitle>Bus Results</ResultsTitle>
              <ResultsCount>{buses.length} buses found</ResultsCount>
            </ResultsHeader>
            
            {buses.map((bus) => (
              <BusCard key={bus._id}>
                <BusHeader>
                  <BusOperator>
                    <OperatorName>{bus.operator}</OperatorName>
                    <BusType>
                      <FaBus /> {bus.type}
                    </BusType>
                    <BusNumber>Bus No: {bus.busNumber}</BusNumber>
                  </BusOperator>
                </BusHeader>
                
                <BusRoute>
                  <CityTime>
                    <City>{bus.departureCity}</City>
                    <Time>{bus.departureTime}</Time>
                  </CityTime>
                  
                  <BusDuration>
                    <Duration>{bus.duration}</Duration>
                    <DurationLine />
                    <FaBus style={{ color: '#6c63ff' }} />
                  </BusDuration>
                  
                  <CityTime>
                    <City>{bus.arrivalCity}</City>
                    <Time>{bus.arrivalTime}</Time>
                  </CityTime>
                </BusRoute>
                
                <BusDetails>
                  <DetailItem>
                    <DetailLabel>Travel Date</DetailLabel>
                    <DetailValue>
                      <FaCalendarAlt /> {bus.date}
                    </DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Departure</DetailLabel>
                    <DetailValue>
                      <FaClock /> {bus.departureTime}
                    </DetailValue>
                  </DetailItem>
                  
                  <DetailItem>
                    <DetailLabel>Arrival</DetailLabel>
                    <DetailValue>
                      <FaMapMarkerAlt /> {bus.arrivalCity} - {bus.arrivalTime}
                    </DetailValue>
                  </DetailItem>
                </BusDetails>
                
                <BusFooter>
                  <BusSeats available={bus.availableSeats}>
                    <FaChair /> {bus.availableSeats} Seats Available
                  </BusSeats>
                  
                  <BusPrice>
                    <Price>₹{bus.price}</Price>
                    <Button onClick={() => handleBooking(bus._id)}>
                      Book Now
                    </Button>
                  </BusPrice>
                </BusFooter>
              </BusCard>
            ))}
          </ResultsContainer>
        )}
      </div>
    </PageContainer>
  );
};

export default Buses;
