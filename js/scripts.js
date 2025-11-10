const currentYear = new Date ();
document.querySelector('#year').textContent = currentYear.getFullYear();

const hb = document.querySelector('#hamburgerBtn');
const pw = document.querySelector('#pageWrapper');

hb.addEventListener('click', () => {
  pw.classList.toggle('moveOver');
});

//Grab the hotel location data
import {hotels} from '../data/hotels.js';
console.log(hotels); 

//Create hotel cards
const hotelCards = document.querySelector('#cards');

hotels.forEach(hotel => {
  // Create card container
  const card = document.createElement('div');
  card.classList.add('hotel-card');
  
  // Create and add hotel image
  const img = document.createElement('img');
  img.src = `images/${hotel.photo}`;
  img.alt = hotel.name;
  
  // Create hotel name
  const name = document.createElement('h2');
  name.textContent = hotel.name;
  
  // Create hotel address
  const address = document.createElement('p');
  address.textContent = hotel.address;
  address.classList.add('address');
  
  // Create hotel phone
  const phone = document.createElement('p');
  phone.textContent = hotel.phone;
  phone.classList.add('phone');
  
  // Append elements directly to card so grid-template-areas work
  card.appendChild(name);
  card.appendChild(img);
  card.appendChild(address);
  card.appendChild(phone);
  
  // Append card to main container
  hotelCards.appendChild(card);
});