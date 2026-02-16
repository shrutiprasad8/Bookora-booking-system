import React, { useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { FaSearch, FaStar, FaMapMarkerAlt, FaUtensils, FaRupeeSign, FaShoppingCart } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2rem 0;
`;

const Hero = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80');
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

const FoodGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const FoodCard = styled.div`
  background-color: #1e1e1e;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const FoodImage = styled.div`
  height: 200px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
  
  ${FoodCard}:hover & img {
    transform: scale(1.05);
  }
`;

const Cuisine = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(108, 99, 255, 0.9);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const FoodContent = styled.div`
  padding: 1.5rem;
`;

const FoodName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: white;
`;

const RestaurantInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const Restaurant = styled.p`
  color: #b3b3b3;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background-color: ${props => props.rating >= 4.5 ? '#4caf50' : props.rating >= 4 ? '#8bc34a' : props.rating >= 3.5 ? '#ffc107' : '#ff9800'};
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const Location = styled.p`
  color: #b3b3b3;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
`;

const FoodPrice = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
`;

const Price = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: #6c63ff;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const CartButton = styled(Button)`
  padding: 0.5rem 1rem;
`;

const Food = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/food/search');
      const data = await response.json();
      
      setFoods(data);
      setSearchPerformed(true);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to fetch food items. Please try again.');
      setLoading(false);
    }
  };
  
  const handleOrder = (foodId) => {
    toast.success(`Food ordered successfully! Order ID: ${foodId}`);
  };
  
  return (
    <PageContainer>
      <div className="container">
        <Hero>
          <HeroTitle>Order Delicious Food</HeroTitle>
          <HeroSubtitle>
            Explore and order from a wide variety of cuisines and restaurants
          </HeroSubtitle>
        </Hero>
        
        <SearchForm onSubmit={handleSearch}>
          <FormRow>
            <FormGroup>
              <Label>Location</Label>
              <Input type="text" placeholder="Enter your location" defaultValue="Delhi" />
            </FormGroup>
            
            <FormGroup>
              <Label>Cuisine</Label>
              <Select defaultValue="any">
                <option value="any">Any Cuisine</option>
                <option value="north_indian">North Indian</option>
                <option value="south_indian">South Indian</option>
                <option value="chinese">Chinese</option>
                <option value="italian">Italian</option>
                <option value="continental">Continental</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <Label>Sort By</Label>
              <Select defaultValue="rating">
                <option value="rating">Rating</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="popularity">Popularity</option>
              </Select>
            </FormGroup>
            
            <FormGroup style={{ alignSelf: 'flex-end' }}>
              <Button type="submit" disabled={loading}>
                <FaSearch /> {loading ? 'Searching...' : 'Search Food'}
              </Button>
            </FormGroup>
          </FormRow>
        </SearchForm>
        
        {searchPerformed && (
          <ResultsContainer>
            <ResultsHeader>
              <ResultsTitle>Food Results</ResultsTitle>
              <ResultsCount>{foods.length} items found</ResultsCount>
            </ResultsHeader>
            
            <FoodGrid>
              {foods.map((food) => (
                <FoodCard key={food._id}>
                  <FoodImage>
                    <img src={food.image} alt={food.name} />
                    <Cuisine>{food.cuisine}</Cuisine>
                  </FoodImage>
                  
                  <FoodContent>
                    <FoodName>{food.name}</FoodName>
                    
                    <RestaurantInfo>
                      <Restaurant>
                        <FaUtensils /> {food.restaurant}
                      </Restaurant>
                      
                      <Rating rating={food.rating}>
                        <FaStar /> {food.rating}
                      </Rating>
                    </RestaurantInfo>
                    
                    <Location>
                      <FaMapMarkerAlt /> {food.location}
                    </Location>
                    
                    <FoodPrice>
                      <Price>
                        <FaRupeeSign /> {food.price}
                      </Price>
                      
                      <CartButton onClick={() => handleOrder(food._id)}>
                        <FaShoppingCart /> Order Now
                      </CartButton>
                    </FoodPrice>
                  </FoodContent>
                </FoodCard>
              ))}
            </FoodGrid>
          </ResultsContainer>
        )}
      </div>
    </PageContainer>
  );
};

export default Food;
