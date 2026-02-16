import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FlightSearch from '../components/FlightSearch';
import styled from 'styled-components';
import { flightService } from '../services/api';
import { toast } from 'react-toastify';

const PageContainer = styled.div`
  padding: 2rem 0;
`;

const PageHeader = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1569154941061-e231b4725ef1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80') no-repeat center center;
  background-size: cover;
  color: white;
  padding: 3rem 0;
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const SearchContainer = styled.div`
  background: white;
  border-radius: 10px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const FlightCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1rem;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 1rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FlightInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FlightPrice = styled.div`
  text-align: right;
  
  .price {
    font-size: 1.5rem;
    font-weight: bold;
    color: #4a6bff;
  }
  
  button {
    margin-top: 1rem;
    background-color: #4a6bff;
    color: white;
    border: none;
    border-radius: 5px;
    padding: 0.75rem 1.5rem;
    cursor: pointer;
    transition: background-color 0.3s;
    
    &:hover {
      background-color: #3a5bef;
    }
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  
  .spinner {
    border: 4px solid rgba(0, 0, 0, 0.1);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border-left-color: #4a6bff;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

const FlightBookingPage = () => {
  const location = useLocation();
  const searchParams = location.state?.searchParams || null;
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (searchParams) {
      searchFlights(searchParams);
    }
  }, [searchParams]);
  
  const searchFlights = async (params) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await flightService.searchFlights(params);
      setFlights(response.data);
    } catch (err) {
      console.error('Error searching flights:', err);
      setError('Failed to fetch flights. Please try again.');
      toast.error('Failed to fetch flights. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleBookFlight = (flightId) => {
    // Navigate to booking page or open booking modal
    console.log('Booking flight with ID:', flightId);
    toast.info('Booking functionality will be implemented soon!');
  };
  
  return (
    <PageContainer>
      <PageHeader>
        <div className="container">
          <PageTitle>Flight Booking</PageTitle>
          <p>Find and book the best flights at competitive prices</p>
        </div>
      </PageHeader>
      
      <div className="container">
        <SearchContainer>
          <h3 className="mb-4">Search Flights</h3>
          <FlightSearch initialValues={searchParams} onSearch={searchFlights} />
        </SearchContainer>
        
        <ResultsContainer>
          <h2 className="mb-4">Flight Results</h2>
          
          {loading ? (
            <LoadingSpinner>
              <div className="spinner"></div>
            </LoadingSpinner>
          ) : error ? (
            <NoResults>
              <h3>Error</h3>
              <p>{error}</p>
            </NoResults>
          ) : flights.length > 0 ? (
            <div>
              {flights.map((flight) => (
                <FlightCard key={flight._id}>
                  <FlightInfo>
                    <h4>{flight.airline}</h4>
                    <p>Flight: {flight.flightNumber}</p>
                  </FlightInfo>
                  
                  <FlightInfo>
                    <div>
                      <strong>{flight.departureTime}</strong> {flight.departureCity}
                    </div>
                    <div>➝</div>
                    <div>
                      <strong>{flight.arrivalTime}</strong> {flight.arrivalCity}
                    </div>
                    <div>
                      <small>Duration: {flight.duration}</small>
                    </div>
                  </FlightInfo>
                  
                  <FlightPrice>
                    <div className="price">${flight.price}</div>
                    <button onClick={() => handleBookFlight(flight._id)}>
                      Book Now
                    </button>
                  </FlightPrice>
                </FlightCard>
              ))}
            </div>
          ) : (
            <NoResults>
              <h3>No Flights Found</h3>
              <p>Try adjusting your search criteria to find more results.</p>
            </NoResults>
          )}
        </ResultsContainer>
      </div>
    </PageContainer>
  );
};

export default FlightBookingPage;
