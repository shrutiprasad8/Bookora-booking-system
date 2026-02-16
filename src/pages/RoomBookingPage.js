import React from 'react';
import { useLocation } from 'react-router-dom';
import RoomSearch from '../components/RoomSearch';
import styled from 'styled-components';

const PageContainer = styled.div`
  padding: 2rem 0;
`;

const PageHeader = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1970&q=80') no-repeat center center;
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

const RoomBookingPage = () => {
  const location = useLocation();
  const searchParams = location.state?.searchParams || null;
  
  // This would normally fetch room data based on searchParams
  const rooms = []; // Placeholder for room data
  
  return (
    <PageContainer>
      <PageHeader>
        <div className="container">
          <PageTitle>Room Booking</PageTitle>
          <p>Find the perfect accommodation for your stay</p>
        </div>
      </PageHeader>
      
      <div className="container">
        <SearchContainer>
          <h3 className="mb-4">Search Rooms</h3>
          <RoomSearch />
        </SearchContainer>
        
        <ResultsContainer>
          <h2 className="mb-4">Room Results</h2>
          
          {rooms.length > 0 ? (
            <div>
              {/* Room results would be mapped here */}
              <p>Room results will be displayed here</p>
            </div>
          ) : (
            <NoResults>
              <h3>No Rooms Found</h3>
              <p>Try adjusting your search criteria to find more results.</p>
            </NoResults>
          )}
        </ResultsContainer>
      </div>
    </PageContainer>
  );
};

export default RoomBookingPage;
