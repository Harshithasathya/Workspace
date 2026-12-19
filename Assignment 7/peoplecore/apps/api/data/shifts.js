
const shifts = [
  {
    id: 1,
    name: "General Shift",
    code: "GS",
    startTime: "09:00",
    endTime: "18:00",
    breakDuration: 60,
    workingHours: 8,
    description: "Standard office working shift"
  },
  {
    id: 2,
    name: "Morning Shift",
    code: "MS",
    startTime: "06:00",
    endTime: "14:00",
    breakDuration: 30,
    workingHours: 7.5,
    description: "Early morning working shift"
  },
  {
    id: 3,
    name: "Evening Shift",
    code: "ES",
    startTime: "14:00",
    endTime: "22:00",
    breakDuration: 30,
    workingHours: 7.5,
    description: "Afternoon and evening working shift"
  }
];

module.exports = shifts;
