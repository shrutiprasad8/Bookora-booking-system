import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaUtensils } from 'react-icons/fa';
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

const FoodSearch = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [deliveryOption, setDeliveryOption] = useState('delivery');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Prepare search params
    const searchParams = {
      location,
      cuisine,
      deliveryOption
    };
    
    // Navigate to food page with search params
    navigate('/food', { state: { searchParams } });
  };
  
  return (
    <SearchForm onSubmit={handleSubmit}>
      <FormGroup>
        <Label><FaMapMarkerAlt /> Location</Label>
        <Input 
          type="text" 
          placeholder="Enter your delivery address"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
      </FormGroup>
      
      <FormGroup>
        <Label><FaUtensils /> Cuisine</Label>
        <Select 
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
        >
          <option value="">All Cuisines</option>
          <option value="italian">Italian</option>
          <option value="chinese">Chinese</option>
          <option value="indian">Indian</option>
          <option value="mexican">Mexican</option>
          <option value="japanese">Japanese</option>
          <option value="thai">Thai</option>
          <option value="american">American</option>
          <option value="mediterranean">Mediterranean</option>
        </Select>
      </FormGroup>
      
      <FormGroup>
        <Label>Delivery Options</Label>
        <Select 
          value={deliveryOption}
          onChange={(e) => setDeliveryOption(e.target.value)}
        >
          <option value="delivery">Delivery</option>
          <option value="pickup">Pickup</option>
          <option value="both">Both</option>
        </Select>
      </FormGroup>
      
      <SearchButton type="submit">
        <FaSearch /> Find Food
      </SearchButton>
    </SearchForm>
  );
};

export default FoodSearch;
