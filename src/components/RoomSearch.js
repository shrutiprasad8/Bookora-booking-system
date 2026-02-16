import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaBed } from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styled from 'styled-components';

const SearchForm = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #4a6bff;
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  font-size: 1rem;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1em;
  
  &:focus {
    outline: none;
    border-color: #4a6bff;
  }
`;

const StyledDatePicker = styled(DatePicker)`
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  font-size: 1rem;
  width: 100%;
  
  &:focus {
    outline: none;
    border-color: #4a6bff;
  }
`;

const SearchButton = styled.button`
  background-color: #4a6bff;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.3s ease;
  margin-top: 1.5rem;
  
  &:hover {
    background-color: #3a5bef;
  }
`;

const RoomSearch = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date(Date.now() + 3 * 24 * 60 * 60 * 1000));
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Prepare search params
    const searchParams = {
      destination,
      checkIn,
      checkOut,
      guests,
      rooms
    };
    
    // Navigate to rooms page with search params
    navigate('/rooms', { state: { searchParams } });
  };
  
  return (
    <SearchForm onSubmit={handleSubmit}>
      <FormGroup>
        <Label><FaMapMarkerAlt /> Destination</Label>
        <Input 
          type="text" 
          placeholder="City, Hotel, or Landmark"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />
      </FormGroup>
      
      <FormGroup>
        <Label><FaCalendarAlt /> Check-in</Label>
        <StyledDatePicker
          selected={checkIn}
          onChange={(date) => setCheckIn(date)}
          minDate={new Date()}
          required
        />
      </FormGroup>
      
      <FormGroup>
        <Label><FaCalendarAlt /> Check-out</Label>
        <StyledDatePicker
          selected={checkOut}
          onChange={(date) => setCheckOut(date)}
          minDate={checkIn}
          required
        />
      </FormGroup>
      
      <FormGroup>
        <Label><FaUsers /> Guests</Label>
        <Select 
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
          ))}
        </Select>
      </FormGroup>
      
      <FormGroup>
        <Label><FaBed /> Rooms</Label>
        <Select 
          value={rooms}
          onChange={(e) => setRooms(e.target.value)}
        >
          {[1, 2, 3, 4, 5].map(num => (
            <option key={num} value={num}>{num} {num === 1 ? 'Room' : 'Rooms'}</option>
          ))}
        </Select>
      </FormGroup>
      
      <SearchButton type="submit">
        <FaSearch /> Search Rooms
      </SearchButton>
    </SearchForm>
  );
};

export default RoomSearch;
