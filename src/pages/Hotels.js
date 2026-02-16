import React, { useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { FaSearch, FaCalendarAlt, FaStar, FaWifi, FaSnowflake, FaTv, FaSwimmingPool } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2rem 0;
`;

const Hero = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80');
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

const HotelsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const HotelCard = styled.div`
  background-color: #1e1e1e;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const HotelImage = styled.div`
  height: 200px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
  
  ${HotelCard}:hover & img {
    transform: scale(1.05);
  }
`;

const HotelContent = styled.div`
  padding: 1.5rem;
`;

const HotelName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: white;
`;

const HotelLocation = styled.p`
  color: #b3b3b3;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const HotelRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Stars = styled.div`
  display: flex;
  color: #ffc107;
`;

const RatingText = styled.span`
  color: #b3b3b3;
`;

const HotelAmenities = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const Amenity = styled.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background-color: #2a2a2a;
  padding: 0.25rem 0.5rem;
  border-radius: 5px;
  font-size: 0.8rem;
  color: #b3b3b3;
`;

const HotelPrice = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
`;

const Price = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: #6c63ff;
`;

const PerNight = styled.span`
  font-size: 0.8rem;
  color: #b3b3b3;
  font-weight: 400;
`;

const Hotels = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/rooms/search');
      const data = await response.json();
      
      setRooms(data);
      setSearchPerformed(true);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch hotels. Please try again.');
      setLoading(false);
    }
  };
  
  const handleBooking = (roomId) => {
    toast.success(`Hotel room booked successfully! Booking ID: ${roomId}`);
  };
  
  // Helper function to render amenity icons
  const renderAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <FaWifi />;
      case 'ac':
        return <FaSnowflake />;
      case 'tv':
        return <FaTv />;
      case 'swimming pool':
        return <FaSwimmingPool />;
      default:
        return null;
    }
  };
  
  return (
    <PageContainer>
      <div className="container">
        <Hero>
          <HeroTitle>Find Your Perfect Stay</HeroTitle>
          <HeroSubtitle>
            Discover and book the best hotels, resorts, and vacation rentals
          </HeroSubtitle>
        </Hero>
        
        <SearchForm onSubmit={handleSearch}>
          <FormRow>
            <FormGroup>
              <Label>Destination</Label>
              <Input type="text" placeholder="City or Hotel Name" defaultValue="Mumbai" />
            </FormGroup>
            
            <FormGroup>
              <Label>Check-in Date</Label>
              <Input type="date" defaultValue="2025-03-15" />
            </FormGroup>
            
            <FormGroup>
              <Label>Check-out Date</Label>
              <Input type="date" defaultValue="2025-03-17" />
            </FormGroup>
          </FormRow>
          
          <FormRow>
            <FormGroup>
              <Label>Guests</Label>
              <Select defaultValue="2">
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5+ Guests</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <Label>Room Type</Label>
              <Select defaultValue="any">
                <option value="any">Any Type</option>
                <option value="standard">Standard</option>
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suite</option>
              </Select>
            </FormGroup>
            
            <FormGroup style={{ alignSelf: 'flex-end' }}>
              <Button type="submit" disabled={loading}>
                <FaSearch /> {loading ? 'Searching...' : 'Search Hotels'}
              </Button>
            </FormGroup>
          </FormRow>
        </SearchForm>
        
        {searchPerformed && (
          <ResultsContainer>
            <ResultsHeader>
              <ResultsTitle>Hotel Results</ResultsTitle>
              <ResultsCount>{rooms.length} hotels found</ResultsCount>
            </ResultsHeader>
            
            <HotelsGrid>
              {rooms.map((room) => (
                <HotelCard key={room._id}>
                  <HotelImage>
                    <img src={room.image} alt={room.name} />
                  </HotelImage>
                  
                  <HotelContent>
                    <HotelName>{room.name}</HotelName>
                    <HotelLocation>
                      {room.hotel}, {room.location}
                    </HotelLocation>
                    
                    <HotelRating>
                      <Stars>
                        {[...Array(Math.floor(room.rating))].map((_, i) => (
                          <FaStar key={i} />
                        ))}
                        {room.rating % 1 !== 0 && <FaStar style={{ opacity: 0.5 }} />}
                      </Stars>
                      <RatingText>{room.rating} / 5</RatingText>
                    </HotelRating>
                    
                    <HotelAmenities>
                      {room.amenities.map((amenity, index) => (
                        <Amenity key={index}>
                          {renderAmenityIcon(amenity)} {amenity}
                        </Amenity>
                      ))}
                    </HotelAmenities>
                    
                    <HotelPrice>
                      <Price>
                        ₹{room.price} <PerNight>{room.perNight ? '/ night' : ''}</PerNight>
                      </Price>
                      <Button onClick={() => handleBooking(room._id)}>
                        Book Now
                      </Button>
                    </HotelPrice>
                  </HotelContent>
                </HotelCard>
              ))}
            </HotelsGrid>
          </ResultsContainer>
        )}
      </div>
    </PageContainer>
  );
};

export default Hotels;
