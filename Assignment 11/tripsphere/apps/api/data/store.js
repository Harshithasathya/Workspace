const store = {
  hotels: [
    {
      id: "HTL-001",
      name: "Grand Chennai Hotel",
      location: "Chennai",
      rating: 4.5,
      price: 3500,
      roomType: "Deluxe Room",
      availableRooms: 8,
      description: "Comfortable hotel with modern facilities."
    },
    {
      id: "HTL-002",
      name: "Royal Bangalore Stay",
      location: "Bangalore",
      rating: 4.3,
      price: 4200,
      roomType: "Premium Room",
      availableRooms: 5,
      description: "Premium accommodation in the city."
    },
    {
      id: "HTL-003",
      name: "Hyderabad Comfort Inn",
      location: "Hyderabad",
      rating: 4.2,
      price: 2800,
      roomType: "Standard Room",
      availableRooms: 10,
      description: "Affordable stay for business and leisure."
    },
    {
      id: "HTL-004",
      name: "Coimbatore Garden Resort",
      location: "Coimbatore",
      rating: 4.6,
      price: 5000,
      roomType: "Suite",
      availableRooms: 4,
      description: "Relaxing resort with garden views."
    }
  ],

  bookings: [],

  users: [
    {
      id: "USR-001",
      name: "Demo Traveler",
      email: "traveler@example.com",
      role: "Traveler"
    }
  ],

  payments: [],
  notifications: []
};

module.exports = store;