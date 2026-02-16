import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaCalendarAlt, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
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

const TripTypeContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const TripTypeButton = styled.button`
  background: ${({ active }) => (active ? '#4a6bff' : 'white')};
  color: ${({ active }) => (active ? 'white' : '#333')};
  border: 1px solid ${({ active }) => (active ? '#4a6bff' : '#e0e0e0')};
  border-radius: 5px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ active }) => (active ? '#3a5bef' : '#f5f5f5')};
  }
`;

const BusSearch = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('oneway');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departDate, setDepartDate] = useState(new Date());
  const [returnDate, setReturnDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
  const [passengers, setPassengers] = useState(1);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Prepare search params
    const searchParams = {
      tripType,
      from,
      to,
      departDate,
      returnDate: tripType === 'oneway' ? null : returnDate,
      passengers
    };
    
    // Navigate to buses page with search params
    navigate('/buses', { state: { searchParams } });
  };
  
  return (
    <div>
      <TripTypeContainer>
        <TripTypeButton 
          active={tripType === 'oneway'} 
          onClick={() => setTripType('oneway')}
          type="button"
        >
          One Way
        </TripTypeButton>
        <TripTypeButton 
          active={tripType === 'roundtrip'} 
          onClick={() => setTripType('roundtrip')}
          type="button"
        >
          Round Trip
        </TripTypeButton>
      </TripTypeContainer>
      
      <SearchForm onSubmit={handleSubmit}>
        <FormGroup>
          <Label><FaMapMarkerAlt /> From</Label>
          <Input 
            type="text" 
            placeholder="Departure City"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <Label><FaMapMarkerAlt /> To</Label>
          <Input 
            type="text" 
            placeholder="Destination City"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <Label><FaCalendarAlt /> Depart</Label>
          <StyledDatePicker
            selected={departDate}
            onChange={(date) => setDepartDate(date)}
            minDate={new Date()}
            required
          />
        </FormGroup>
        
        {tripType === 'roundtrip' && (
          <FormGroup>
            <Label><FaCalendarAlt /> Return</Label>
            <StyledDatePicker
              selected={returnDate}
              onChange={(date) => setReturnDate(date)}
              minDate={departDate}
              required
            />
          </FormGroup>
        )}
        
        <FormGroup>
          <Label><FaUsers /> Passengers</Label>
          <Select 
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
            ))}
          </Select>
        </FormGroup>
        
        <SearchButton type="submit">
          <FaSearch /> Search Buses
        </SearchButton>
      </SearchForm>
    </div>
  );
};

export default BusSearch;
