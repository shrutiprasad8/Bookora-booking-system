import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { toast } from 'react-toastify';
import { FaPlane, FaHotel, FaBus, FaUtensils, FaCalendarAlt, FaCheck, FaTimes } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2rem 0;
  min-height: 80vh;
`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
  text-align: center;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  color: white;
  margin-bottom: 1rem;
`;

const PageDescription = styled.p`
  color: #b3b3b3;
  max-width: 700px;
  margin: 0 auto;
`;

const BookingsContainer = styled.div`
  background-color: #1e1e1e;
  border-radius: 10px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
`;

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #333;
  margin-bottom: 1.5rem;
  overflow-x: auto;
  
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

const BookingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const BookingCard = styled.div`
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

const BookingIcon = styled.div`
  width: 50px;
  height: 50px;
  background-color: #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: ${({ type }) => 
    type === 'flight' ? '#4caf50' : 
    type === 'hotel' ? '#2196f3' : 
    type === 'bus' ? '#ff9800' : 
    '#e91e63'
  };
`;

const BookingInfo = styled.div`
  flex: 1;
`;

const BookingTitle = styled.h3`
  color: white;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
`;

const BookingDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.5rem;
`;

const BookingDetail = styled.div`
  color: #b3b3b3;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const BookingStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  width: fit-content;
  background-color: ${({ status }) => 
    status === 'confirmed' ? 'rgba(76, 175, 80, 0.2)' : 
    status === 'pending' ? 'rgba(255, 152, 0, 0.2)' : 
    'rgba(244, 67, 54, 0.2)'
  };
  color: ${({ status }) => 
    status === 'confirmed' ? '#4caf50' : 
    status === 'pending' ? '#ff9800' : 
    '#f44336'
  };
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #b3b3b3;
`;

const EmptyStateTitle = styled.h3`
  font-size: 1.5rem;
  color: white;
  margin-bottom: 1rem;
`;

const EmptyStateDescription = styled.p`
  margin-bottom: 2rem;
`;

const BookingStatusPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // In a real app, you would fetch from your API with authentication
        // For demo purposes, we'll use mock data
        const mockBookings = [
          {
            id: 'FLT-1234',
            type: 'flight',
            title: 'Delhi to Mumbai',
            details: {
              date: '2025-03-15',
              time: '10:30 AM',
              airline: 'IndiGo',
              passengers: 2
            },
            status: 'confirmed',
            price: 5600
          },
          {
            id: 'HTL-5678',
            type: 'hotel',
            title: 'Grand Hyatt Mumbai',
            details: {
              checkIn: '2025-03-15',
              checkOut: '2025-03-18',
              roomType: 'Deluxe',
              guests: 2
            },
            status: 'confirmed',
            price: 24000
          },
          {
            id: 'BUS-9012',
            type: 'bus',
            title: 'Mumbai to Pune',
            details: {
              date: '2025-03-20',
              time: '08:00 AM',
              busType: 'AC Sleeper',
              seats: '12, 13'
            },
            status: 'pending',
            price: 1200
          },
          {
            id: 'FOOD-3456',
            type: 'food',
            title: 'Order from Spice Kitchen',
            details: {
              date: '2025-03-05',
              time: '07:30 PM',
              items: 4,
              delivery: 'Home Delivery'
            },
            status: 'completed',
            price: 850
          }
        ];
        
        setTimeout(() => {
          setBookings(mockBookings);
          setLoading(false);
        }, 1000);
      } catch (error) {
        toast.error('Failed to fetch bookings. Please try again.');
        setLoading(false);
      }
    };
    
    fetchBookings();
  }, []);
  
  const filteredBookings = activeTab === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.type === activeTab);
  
  const getBookingIcon = (type) => {
    switch (type) {
      case 'flight':
        return <FaPlane />;
      case 'hotel':
        return <FaHotel />;
      case 'bus':
        return <FaBus />;
      case 'food':
        return <FaUtensils />;
      default:
        return null;
    }
  };
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
        return <FaCheck />;
      case 'pending':
        return <FaCalendarAlt />;
      case 'cancelled':
        return <FaTimes />;
      default:
        return null;
    }
  };
  
  return (
    <PageContainer>
      <div className="container">
        <PageHeader>
          <PageTitle>My Bookings</PageTitle>
          <PageDescription>
            View and manage all your bookings in one place. Track the status of your flights, hotels, buses, and food orders.
          </PageDescription>
        </PageHeader>
        
        <BookingsContainer>
          <TabContainer>
            <Tab 
              active={activeTab === 'all'} 
              onClick={() => setActiveTab('all')}
            >
              All Bookings
            </Tab>
            <Tab 
              active={activeTab === 'flight'} 
              onClick={() => setActiveTab('flight')}
            >
              <FaPlane /> Flights
            </Tab>
            <Tab 
              active={activeTab === 'hotel'} 
              onClick={() => setActiveTab('hotel')}
            >
              <FaHotel /> Hotels
            </Tab>
            <Tab 
              active={activeTab === 'bus'} 
              onClick={() => setActiveTab('bus')}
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
          
          {loading ? (
            <EmptyState>
              <EmptyStateTitle>Loading your bookings...</EmptyStateTitle>
            </EmptyState>
          ) : filteredBookings.length > 0 ? (
            <BookingList>
              {filteredBookings.map((booking) => (
                <BookingCard key={booking.id}>
                  <BookingIcon type={booking.type}>
                    {getBookingIcon(booking.type)}
                  </BookingIcon>
                  
                  <BookingInfo>
                    <BookingTitle>{booking.title}</BookingTitle>
                    <BookingDetails>
                      <BookingDetail>
                        <strong>Booking ID:</strong> {booking.id}
                      </BookingDetail>
                      {booking.details.date && (
                        <BookingDetail>
                          <FaCalendarAlt /> {booking.details.date}
                        </BookingDetail>
                      )}
                      {booking.details.time && (
                        <BookingDetail>
                          {booking.details.time}
                        </BookingDetail>
                      )}
                      {booking.details.checkIn && (
                        <BookingDetail>
                          <strong>Check-in:</strong> {booking.details.checkIn}
                        </BookingDetail>
                      )}
                      {booking.details.checkOut && (
                        <BookingDetail>
                          <strong>Check-out:</strong> {booking.details.checkOut}
                        </BookingDetail>
                      )}
                    </BookingDetails>
                    <BookingStatus status={booking.status}>
                      {getStatusIcon(booking.status)} {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </BookingStatus>
                  </BookingInfo>
                  
                  <div>
                    <BookingDetail>
                      <strong>₹{booking.price}</strong>
                    </BookingDetail>
                  </div>
                </BookingCard>
              ))}
            </BookingList>
          ) : (
            <EmptyState>
              <EmptyStateTitle>No bookings found</EmptyStateTitle>
              <EmptyStateDescription>
                You don't have any {activeTab !== 'all' ? activeTab : ''} bookings yet.
              </EmptyStateDescription>
            </EmptyState>
          )}
        </BookingsContainer>
      </div>
    </PageContainer>
  );
};

export default BookingStatusPage;
