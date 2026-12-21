
const store = {
  shipments: [
    {
      id: "SHP-001",
      customerName: "ABC Technologies",
      origin: "Chennai",
      destination: "Bangalore",
      status: "Pending",
      priority: "High",
      weight: 250,
      createdAt: new Date().toISOString()
    },
    {
      id: "SHP-002",
      customerName: "Global Traders",
      origin: "Coimbatore",
      destination: "Hyderabad",
      status: "In Transit",
      priority: "Normal",
      weight: 500,
      createdAt: new Date().toISOString()
    }
  ],

  vehicles: [
    {
      id: "VEH-001",
      registrationNumber: "TN01AB1234",
      type: "Truck",
      capacity: 5000,
      status: "Available"
    },
    {
      id: "VEH-002",
      registrationNumber: "TN02CD5678",
      type: "Van",
      capacity: 1500,
      status: "On Trip"
    }
  ],

  drivers: [
    {
      id: "DRV-001",
      name: "Arun Kumar",
      phone: "9876543210",
      licenseNumber: "TN2026001",
      status: "Available"
    },
    {
      id: "DRV-002",
      name: "Rahul Sharma",
      phone: "9876543211",
      licenseNumber: "TN2026002",
      status: "On Duty"
    }
  ],

  assignments: [],
  routes: [],
  trackingEvents: [],
  deliveryProofs: [],
  maintenance: [],
  notifications: []
};

module.exports = store;
