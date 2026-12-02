import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlane, FaHotel, FaBus, FaUtensils, FaArrowRight, FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUser } from 'react-icons/fa';
import styled from 'styled-components';

const PageWrapper = styled.div`
  background-color: #121212;
`;

const HeroOuter = styled.section`
  background-color: #121212;
  padding: 2.5rem 1.5rem 1.5rem;

  @media (max-width: 768px) {
    padding: 1.25rem 1rem 1rem;
  }
`;

const HeroCard = styled.div`
  position: relative;
  max-width: 1160px;
  margin: 0 auto;
  background: radial-gradient(circle at 50% 28%, rgba(108, 99, 255, 0.08) 0%, rgba(30, 30, 30, 0) 60%), #1e1e1e;
  border: 1px solid #2e2e36;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 4.5rem 2rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    padding: 3rem 1.25rem 0.5rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 300;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0 0 1rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 1.85rem;
    letter-spacing: 0.18em;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 0.95rem;
  font-weight: 300;
  line-height: 1.7;
  max-width: 520px;
  margin: 0 0 2rem;
  color: #b3b3b3;

  @media (max-width: 768px) {
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
  }
`;

const HeroButton = styled.button`
  background: transparent;
  color: #ffffff;
  border: 1px solid #6c63ff;
  padding: 0.7rem 2.1rem;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background-color: #6c63ff;
    color: #ffffff;
    box-shadow: 0 6px 20px rgba(108, 99, 255, 0.35);
  }
`;

const LandscapeWrapper = styled.div`
  width: 100%;
  margin-top: -2.5rem;
  line-height: 0;
  pointer-events: none;

  svg {
    width: 100%;
    height: auto;
    display: block;
  }

  @media (max-width: 768px) {
    margin-top: 0.5rem;
  }
`;

const SearchSection = styled.section`
  background-color: #121212;
  padding: 1.5rem 1.5rem 0;

  @media (max-width: 768px) {
    padding: 1rem 1rem 0;
  }
`;

const SearchContainer = styled.div`
  background: #1e1e1e;
  border: 1px solid #2e2e36;
  border-radius: 10px;
  padding: 2rem;
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    padding: 1.25rem;
  }
`;

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #333;
  margin-bottom: 1.5rem;
  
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

const SearchForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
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

const ServicesSection = styled.section`
  padding: 5rem 0;
  background-color: #121212;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  color: white;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: #6c63ff;
  }
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ServiceCard = styled.div`
  background: #1e1e1e;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
  }
`;

const ServiceImage = styled.div`
  height: 200px;
  background-size: cover;
  background-position: center;
`;

const ServiceContent = styled.div`
  padding: 1.5rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
`;

const ServiceDescription = styled.p`
  color: #b3b3b3;
  margin-bottom: 1.5rem;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #6c63ff;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  font-weight: 500;
  transition: background-color 0.3s ease;
  text-decoration: none;
  
  &:hover {
    background-color: #5a52d5;
    color: white;
  }
`;

const CTASection = styled.section`
  padding: 5rem 0;
  background: linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), 
              url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1721&q=80') no-repeat center center;
  background-size: cover;
  text-align: center;
  color: white;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const CTASubtitle = styled.p`
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto 2rem auto;
  color: #b3b3b3;
`;

const Home = () => {
  const [activeTab, setActiveTab] = useState('flights');
  const navigate = useNavigate();
  
  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/${activeTab}`);
  };

  const handleStartNow = () => {
    const el = document.getElementById('booking-search');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  const renderSearchForm = () => {
    switch (activeTab) {
      case 'flights':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>From</Label>
                <Input type="text" placeholder="City or Airport" />
              </FormGroup>
              <FormGroup>
                <Label>To</Label>
                <Input type="text" placeholder="City or Airport" />
              </FormGroup>
              <FormGroup>
                <Label>Departure</Label>
                <Input type="date" />
              </FormGroup>
              <FormGroup>
                <Label>Return (Optional)</Label>
                <Input type="date" />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Passengers</Label>
                <Select>
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4+ Passengers</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Class</Label>
                <Select>
                  <option value="economy">Economy</option>
                  <option value="business">Business</option>
                  <option value="first">First Class</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Flights
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      case 'hotels':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>Destination</Label>
                <Input type="text" placeholder="City or Hotel" />
              </FormGroup>
              <FormGroup>
                <Label>Check-in</Label>
                <Input type="date" />
              </FormGroup>
              <FormGroup>
                <Label>Check-out</Label>
                <Input type="date" />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Guests</Label>
                <Select>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Room Type</Label>
                <Select>
                  <option value="any">Any Type</option>
                  <option value="standard">Standard</option>
                  <option value="deluxe">Deluxe</option>
                  <option value="suite">Suite</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Hotels
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      case 'buses':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>From</Label>
                <Input type="text" placeholder="Departure City" />
              </FormGroup>
              <FormGroup>
                <Label>To</Label>
                <Input type="text" placeholder="Arrival City" />
              </FormGroup>
              <FormGroup>
                <Label>Travel Date</Label>
                <Input type="date" />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Passengers</Label>
                <Select>
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4+ Passengers</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Bus Type</Label>
                <Select>
                  <option value="any">Any Type</option>
                  <option value="ac">AC</option>
                  <option value="sleeper">Sleeper</option>
                  <option value="semi_sleeper">Semi-Sleeper</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Buses
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      case 'food':
        return (
          <SearchForm onSubmit={handleSearch}>
            <FormRow>
              <FormGroup>
                <Label>Location</Label>
                <Input type="text" placeholder="Enter your location" />
              </FormGroup>
              <FormGroup>
                <Label>Cuisine</Label>
                <Select>
                  <option value="any">Any Cuisine</option>
                  <option value="north_indian">North Indian</option>
                  <option value="south_indian">South Indian</option>
                  <option value="chinese">Chinese</option>
                  <option value="italian">Italian</option>
                </Select>
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Sort By</Label>
                <Select>
                  <option value="rating">Rating</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </Select>
              </FormGroup>
              <FormGroup style={{ alignSelf: 'flex-end' }}>
                <Button type="submit">
                  <FaSearch /> Search Food
                </Button>
              </FormGroup>
            </FormRow>
          </SearchForm>
        );
      default:
        return null;
    }
  };
  
  return (
    <PageWrapper>
      <HeroOuter>
        <HeroCard>
          <HeroContent>
            <HeroTitle>EXPLORE THE WORLD</HeroTitle>
            <HeroSubtitle>
              Discover seamless flights, curated hotels, comfortable buses, and local dining — all crafted for your next unforgettable journey.
            </HeroSubtitle>
            <HeroButton type="button" onClick={handleStartNow}>
              START NOW
            </HeroButton>
          </HeroContent>

          <LandscapeWrapper aria-hidden="true">
            <svg viewBox="0 0 1200 380" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="headlightBeam" x1="100%" y1="50%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#6c63ff" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#6c63ff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Layer 1: Distant jagged pine ridge framing left and right */}
              <path
                d="M0,90 L14,118 L24,84 L38,125 L50,104 L64,140 L78,112 L92,152 L106,128 L120,164 L136,138 L152,174 L168,148 L184,182 L202,156 L220,194 L236,166 L254,202 L272,178 L290,210 L310,188 L330,218 L352,196 L372,226 L394,208 L416,238 L442,222 L468,248 L496,238 L526,260 L560,256 L600,266 L644,254 L676,240 L706,250 L734,226 L760,238 L784,210 L810,224 L834,192 L858,208 L882,174 L904,190 L928,154 L950,172 L974,132 L996,154 L1020,112 L1042,138 L1064,92 L1086,120 L1108,74 L1128,104 L1150,58 L1170,92 L1190,44 L1200,58 L1200,290 L0,290 Z"
                fill="#2b2848"
              />

              {/* Layer 2: Mid-ground geometric mountains */}
              <path
                d="M0,150 L95,228 L205,168 L315,236 L418,196 L530,264 L640,268 L795,156 L920,236 L1040,174 L1135,232 L1200,190 L1200,290 L0,290 Z"
                fill="#38346b"
              />

              {/* Layer 3: Foreground sharper peaks & slopes */}
              <path
                d="M0,224 L80,256 L175,244 L265,264 L365,192 L465,268 L560,282 L670,280 L765,238 L855,262 L955,202 L1055,256 L1145,234 L1200,250 L1200,290 L0,290 Z"
                fill="#4b459c"
              />

              {/* Headlight beam */}
              <polygon points="518,266 290,290 518,284" fill="url(#headlightBeam)" />

              {/* Left Palm Trees */}
              <g fill="#201e3d">
                {/* Tall left palm */}
                <path d="M116,290 Q118,245 108,206 L113,206 Q124,245 123,290 Z" />
                <path d="M110,208 C92,194 72,198 62,212 C78,205 94,205 110,208 Z" />
                <path d="M110,208 C88,186 68,182 54,192 C72,190 92,196 110,208 Z" />
                <path d="M110,208 C98,182 82,172 68,176 C84,180 98,190 110,208 Z" />
                <path d="M111,208 C124,184 142,180 156,190 C138,188 122,196 111,208 Z" />
                <path d="M111,208 C132,192 152,196 164,210 C146,204 128,204 111,208 Z" />
                <path d="M110,209 C92,208 76,220 70,234 C84,222 96,216 110,209 Z" />
                <path d="M111,209 C126,210 140,222 146,236 C134,224 122,216 111,209 Z" />

                {/* Smaller left palm */}
                <path d="M196,290 Q198,262 204,238 L208,239 Q202,262 201,290 Z" />
                <path d="M206,240 C192,228 176,230 168,242 C180,236 194,236 206,240 Z" />
                <path d="M206,240 C190,222 174,220 164,228 C178,226 192,230 206,240 Z" />
                <path d="M206,240 C218,222 234,220 246,228 C232,226 218,230 206,240 Z" />
                <path d="M206,240 C222,228 238,232 246,244 C234,238 220,236 206,240 Z" />
                <path d="M205,241 C192,242 180,252 176,262 C186,252 195,246 205,241 Z" />
              </g>

              {/* Right Palm Tree Cluster */}
              <g fill="#1c1a38">
                {/* Mid-right palm */}
                <path d="M948,290 Q950,255 944,224 L949,224 Q956,255 954,290 Z" />
                <path d="M946,225 C930,212 912,215 904,228 C918,220 932,220 946,225 Z" />
                <path d="M946,225 C928,205 910,202 898,212 C914,210 930,214 946,225 Z" />
                <path d="M947,225 C962,206 980,204 992,214 C976,212 962,216 947,225 Z" />
                <path d="M947,225 C966,214 984,218 994,230 C980,224 964,222 947,225 Z" />
                <path d="M946,226 C932,228 918,238 914,250 C924,238 935,232 946,226 Z" />

                {/* Tall right palm 1 */}
                <path d="M1076,290 Q1074,235 1060,186 L1066,185 Q1082,235 1084,290 Z" />
                <path d="M1063,187 C1042,170 1018,174 1006,190 C1024,180 1044,180 1063,187 Z" />
                <path d="M1063,187 C1038,162 1014,158 998,170 C1020,166 1042,172 1063,187 Z" />
                <path d="M1063,187 C1050,158 1032,146 1016,152 C1034,156 1050,168 1063,187 Z" />
                <path d="M1064,187 C1078,160 1100,156 1116,168 C1096,166 1080,174 1064,187 Z" />
                <path d="M1064,187 C1088,170 1110,174 1124,190 C1104,182 1084,182 1064,187 Z" />
                <path d="M1063,188 C1044,190 1026,204 1020,220 C1034,206 1048,196 1063,188 Z" />
                <path d="M1064,188 C1082,190 1098,204 1104,220 C1090,206 1076,196 1064,188 Z" />

                {/* Tall right palm 2 */}
                <path d="M1116,290 Q1122,240 1134,198 L1139,199 Q1128,242 1123,290 Z" />
                <path d="M1136,200 C1118,184 1098,186 1088,200 C1104,192 1120,192 1136,200 Z" />
                <path d="M1136,200 C1116,176 1096,172 1082,182 C1100,180 1118,186 1136,200 Z" />
                <path d="M1137,200 C1152,176 1172,174 1186,184 C1168,182 1152,188 1137,200 Z" />
                <path d="M1137,200 C1158,184 1178,188 1190,202 C1172,196 1154,194 1137,200 Z" />
                <path d="M1137,201 C1152,204 1166,216 1172,230 C1160,218 1148,208 1137,201 Z" />
              </g>

              {/* Stylized Camper Van */}
              <g>
                {/* Van Main Body */}
                <path
                  d="M520,282 L520,264 C520,256 525,244 534,234 C542,226 552,223 565,223 L678,223 C692,223 700,231 702,246 L705,274 L705,282 C705,285 702,287 698,287 L526,287 C522,287 520,285 520,282 Z"
                  fill="#121212"
                />
                {/* Accent Curved Wave */}
                <path
                  d="M521,264 C562,256 618,266 704,274 L704,282 C704,284 702,286 698,286 L526,286 C522,286 520,284 520,281 Z"
                  fill="#2a2a36"
                />
                {/* Thin Purple Pin-stripe */}
                <path
                  d="M521,264 C565,256 620,265 704,273"
                  fill="none"
                  stroke="#6c63ff"
                  strokeWidth="2"
                />
                {/* Roof Rack */}
                <rect x="572" y="219" width="96" height="3" rx="1.5" fill="#6c63ff" />
                {/* Windows */}
                <path d="M534,248 L544,231 C547,228 552,227 558,227 L564,227 L564,248 Z" fill="#b3b3b3" />
                <rect x="570" y="227" width="38" height="21" rx="3" fill="#b3b3b3" />
                <rect x="614" y="227" width="38" height="21" rx="3" fill="#b3b3b3" />
                <rect x="658" y="227" width="32" height="21" rx="3" fill="#b3b3b3" />
                {/* Headlight */}
                <circle cx="523" cy="272" r="3" fill="#ffffff" />
                {/* Front & Rear Bumpers */}
                <rect x="515" y="280" width="12" height="5" rx="2" fill="#6c63ff" />
                <rect x="698" y="280" width="11" height="5" rx="2" fill="#6c63ff" />
                {/* Wheel Arches */}
                <circle cx="556" cy="287" r="15" fill="#1e1e1e" />
                <circle cx="668" cy="287" r="15" fill="#1e1e1e" />
                {/* Tires & Rims */}
                <circle cx="556" cy="288" r="12" fill="#121212" />
                <circle cx="556" cy="288" r="6.5" fill="#6c63ff" />
                <circle cx="556" cy="288" r="3" fill="#ffffff" />
                <circle cx="668" cy="288" r="12" fill="#121212" />
                <circle cx="668" cy="288" r="6.5" fill="#6c63ff" />
                <circle cx="668" cy="288" r="3" fill="#ffffff" />
              </g>

              {/* Bottom Layered Horizontal Bands */}
              <rect x="0" y="290" width="1200" height="18" fill="#5a52d5" />
              <rect x="0" y="308" width="1200" height="18" fill="#4c45b5" />
              <rect x="0" y="326" width="1200" height="18" fill="#3c378f" />
              <rect x="0" y="344" width="1200" height="18" fill="#2d2966" />
              <rect x="0" y="362" width="1200" height="18" fill="#222047" />
            </svg>
          </LandscapeWrapper>
        </HeroCard>
      </HeroOuter>

      <SearchSection id="booking-search">
        <SearchContainer>
          <TabContainer>
            <Tab 
              active={activeTab === 'flights'} 
              onClick={() => setActiveTab('flights')}
            >
              <FaPlane /> Flights
            </Tab>
            <Tab 
              active={activeTab === 'hotels'} 
              onClick={() => setActiveTab('hotels')}
            >
              <FaHotel /> Hotels
            </Tab>
            <Tab 
              active={activeTab === 'buses'} 
              onClick={() => setActiveTab('buses')}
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
          {renderSearchForm()}
        </SearchContainer>
      </SearchSection>
      
      <ServicesSection>
        <div className="container">
          <SectionTitle>Our Services</SectionTitle>
          <ServicesGrid>
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaPlane /> Flight Booking</ServiceTitle>
                <ServiceDescription>
                  Find and book the best flights at competitive prices. Compare airlines and get the best deals.
                </ServiceDescription>
                <CTAButton to="/flights">
                  Book Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
            
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1970&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaHotel /> Hotel Booking</ServiceTitle>
                <ServiceDescription>
                  Find the perfect accommodation for your stay. Choose from a wide range of hotels, resorts, and more.
                </ServiceDescription>
                <CTAButton to="/hotels">
                  Book Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
            
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1969&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaBus /> Bus Booking</ServiceTitle>
                <ServiceDescription>
                  Book bus tickets for your journey. Find the most convenient routes and schedules.
                </ServiceDescription>
                <CTAButton to="/buses">
                  Book Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
            
            <ServiceCard>
              <ServiceImage style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')` }} />
              <ServiceContent>
                <ServiceTitle><FaUtensils /> Food Ordering</ServiceTitle>
                <ServiceDescription>
                  Order delicious food from the best restaurants. Get it delivered to your location.
                </ServiceDescription>
                <CTAButton to="/food">
                  Order Now <FaArrowRight />
                </CTAButton>
              </ServiceContent>
            </ServiceCard>
          </ServicesGrid>
        </div>
      </ServicesSection>
      
      <CTASection>
        <div className="container">
          <CTATitle>Ready to start your journey?</CTATitle>
          <CTASubtitle>Sign up now and get exclusive deals on your first booking!</CTASubtitle>
          <CTAButton to="/register">
            Get Started <FaArrowRight />
          </CTAButton>
        </div>
      </CTASection>
    </PageWrapper>
  );
};

export default Home;
