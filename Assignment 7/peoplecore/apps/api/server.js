
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const employees = require("./data/employees");
const departments = require("./data/departments");
const attendance = require("./data/attendance");
const shifts = require("./data/shifts");

const app = express();
const PORT = process.env.PORT || 5003;

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());
app.use(express.json());

// ==========================================
// HOME AND HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to PeopleCore HRMS API",
    status: "Running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "PeopleCore API",
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// EMPLOYEE MANAGEMENT APIs
// ==========================================

// Get all employees
app.get("/api/employees", (req, res) => {
  const { search, department, status } = req.query;
  let result = [...employees];

  if (search) {
    const term = search.toLowerCase();

    result = result.filter(employee =>
      `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(term) ||
      employee.email.toLowerCase().includes(term) ||
      employee.employeeCode.toLowerCase().includes(term)
    );
  }

  if (department) {
    result = result.filter(employee =>
      employee.department.toLowerCase() === department.toLowerCase()
    );
  }

  if (status) {
    result = result.filter(employee =>
      employee.status.toLowerCase() === status.toLowerCase()
    );
  }

  res.json({
    total: result.length,
    employees: result
  });
});

// Get employee by ID
app.get("/api/employees/:id", (req, res) => {
  const employee = employees.find(
    item => item.id === Number(req.params.id)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.json(employee);
});

// Add employee
app.post("/api/employees", (req, res) => {
  const {
    employeeCode,
    firstName,
    lastName,
    email,
    department,
    designation,
    role,
    joiningDate,
    salary
  } = req.body;

  if (
    !employeeCode || !firstName || !lastName ||
    !email || !department || !designation ||
    !role || !joiningDate ||
    salary === undefined || salary === null
  ) {
    return res.status(400).json({
      message: "Please provide all required employee details"
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      message: "Invalid email address"
    });
  }

  if (!Number.isFinite(Number(salary)) || Number(salary) < 0) {
    return res.status(400).json({
      message: "Salary must be a valid non-negative number"
    });
  }

  if (employees.some(e =>
    e.email.toLowerCase() === email.toLowerCase()
  )) {
    return res.status(409).json({
      message: "Email already exists"
    });
  }

  if (employees.some(e =>
    e.employeeCode.toLowerCase() === employeeCode.toLowerCase()
  )) {
    return res.status(409).json({
      message: "Employee code already exists"
    });
  }

  const newEmployee = {
    id: Math.max(0, ...employees.map(e => e.id)) + 1,
    employeeCode,
    firstName,
    lastName,
    email,
    department,
    designation,
    role,
    status: "Active",
    joiningDate,
    salary: Number(salary)
  };

  employees.push(newEmployee);

  res.status(201).json({
    message: "Employee created successfully",
    employee: newEmployee
  });
});

// Update employee
app.patch("/api/employees/:id", (req, res) => {
  const employee = employees.find(
    item => item.id === Number(req.params.id)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  const allowedFields = [
    "firstName",
    "lastName",
    "department",
    "designation",
    "role",
    "status",
    "joiningDate"
  ];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      employee[field] = req.body[field];
    }
  }

  res.json({
    message: "Employee updated successfully",
    employee
  });
});

// Delete employee
app.delete("/api/employees/:id", (req, res) => {
  const index = employees.findIndex(
    item => item.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  employees.splice(index, 1);

  res.json({
    message: "Employee deleted successfully"
  });
});

// ==========================================
// DEPARTMENT MANAGEMENT APIs
// ==========================================

// Get all departments
app.get("/api/departments", (req, res) => {
  res.json({
    total: departments.length,
    departments
  });
});

// Get department by ID
app.get("/api/departments/:id", (req, res) => {
  const department = departments.find(
    item => item.id === Number(req.params.id)
  );

  if (!department) {
    return res.status(404).json({
      message: "Department not found"
    });
  }

  res.json(department);
});

// Create department
app.post("/api/departments", (req, res) => {
  const { name, code, manager, description } = req.body;

  if (!name || !code) {
    return res.status(400).json({
      message: "Department name and code are required"
    });
  }

  if (departments.some(d =>
    d.code.toLowerCase() === code.toLowerCase()
  )) {
    return res.status(409).json({
      message: "Department code already exists"
    });
  }

  const newDepartment = {
    id: Math.max(0, ...departments.map(d => d.id)) + 1,
    name,
    code,
    manager: manager || "Not Assigned",
    employeeCount: 0,
    description: description || ""
  };

  departments.push(newDepartment);

  res.status(201).json({
    message: "Department created successfully",
    department: newDepartment
  });
});

// ==========================================
// ATTENDANCE MANAGEMENT APIs
// ==========================================

// Get attendance records
app.get("/api/attendance", (req, res) => {
  const { employeeId, date, status } = req.query;
  let result = [...attendance];

  if (employeeId) {
    result = result.filter(
      item => item.employeeId === Number(employeeId)
    );
  }

  if (date) {
    result = result.filter(item => item.date === date);
  }

  if (status) {
    result = result.filter(
      item => item.status.toLowerCase() === status.toLowerCase()
    );
  }

  res.json({
    total: result.length,
    attendance: result
  });
});

// Get attendance by employee ID
app.get("/api/attendance/employee/:employeeId", (req, res) => {
  const employee = employees.find(
    item => item.id === Number(req.params.employeeId)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  const records = attendance.filter(
    item => item.employeeId === employee.id
  );

  res.json({
    employee: `${employee.firstName} ${employee.lastName}`,
    total: records.length,
    records
  });
});

// Employee check-in
app.post("/api/attendance/check-in", (req, res) => {
  const { employeeId } = req.body;

  const employee = employees.find(
    item => item.id === Number(employeeId)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  const today = new Date().toISOString().slice(0, 10);

  const existing = attendance.find(
    item => item.employeeId === employee.id &&
      item.date === today
  );

  if (existing) {
    return res.status(409).json({
      message: "Attendance already recorded for today"
    });
  }

  const now = new Date();
  const checkIn = now.toTimeString().slice(0, 5);

  const record = {
    id: Math.max(0, ...attendance.map(a => a.id)) + 1,
    employeeId: employee.id,
    employeeName: `${employee.firstName} ${employee.lastName}`,
    date: today,
    checkIn,
    checkOut: null,
    status: "Present",
    workingHours: 0
  };

  attendance.push(record);

  res.status(201).json({
    message: "Check-in successful",
    record
  });
});

// Employee check-out
app.post("/api/attendance/check-out", (req, res) => {
  const { employeeId } = req.body;

  const employee = employees.find(
    item => item.id === Number(employeeId)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  const today = new Date().toISOString().slice(0, 10);

  const record = attendance.find(
    item => item.employeeId === employee.id &&
      item.date === today
  );

  if (!record || !record.checkIn) {
    return res.status(404).json({
      message: "Please check in before checking out"
    });
  }

  if (record.checkOut) {
    return res.status(409).json({
      message: "You have already checked out"
    });
  }

  const now = new Date();
  const checkOut = now.toTimeString().slice(0, 5);

  const [inHour, inMinute] = record.checkIn.split(":").map(Number);
  const [outHour, outMinute] = checkOut.split(":").map(Number);

  const start = inHour * 60 + inMinute;
  const end = outHour * 60 + outMinute;

  if (end < start) {
    return res.status(400).json({
      message: "Check-out time cannot be earlier than check-in"
    });
  }

  record.checkOut = checkOut;
  record.workingHours = Number(((end - start) / 60).toFixed(2));

  res.json({
    message: "Check-out successful",
    record
  });
});

// ==========================================
// SHIFT MANAGEMENT APIs
// ==========================================

// Get all shifts
app.get("/api/shifts", (req, res) => {
  res.json({
    total: shifts.length,
    shifts
  });
});

// Get shift by ID
app.get("/api/shifts/:id", (req, res) => {
  const shift = shifts.find(
    item => item.id === Number(req.params.id)
  );

  if (!shift) {
    return res.status(404).json({
      message: "Shift not found"
    });
  }

  res.json(shift);
});

// Create new shift
app.post("/api/shifts", (req, res) => {
  const {
    name,
    code,
    startTime,
    endTime,
    breakDuration
  } = req.body;

  if (!name || !code || !startTime || !endTime) {
    return res.status(400).json({
      message: "Name, code, start time and end time are required"
    });
  }

  const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;

  if (!timePattern.test(startTime) || !timePattern.test(endTime)) {
    return res.status(400).json({
      message: "Time must use HH:MM format"
    });
  }

  if (startTime === endTime) {
    return res.status(400).json({
      message: "Start and end times cannot be the same"
    });
  }

  if (shifts.some(s =>
    s.code.toLowerCase() === code.toLowerCase()
  )) {
    return res.status(409).json({
      message: "Shift code already exists"
    });
  }

  const breakMinutes = Number(breakDuration || 0);

  if (!Number.isInteger(breakMinutes) || breakMinutes < 0) {
    return res.status(400).json({
      message: "Break duration must be a non-negative whole number"
    });
  }

  const toMinutes = time =>
    Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

  let duration = toMinutes(endTime) - toMinutes(startTime);

  if (duration <= 0) {
    duration += 24 * 60;
  }

  if (breakMinutes >= duration) {
    return res.status(400).json({
      message: "Break duration must be shorter than shift duration"
    });
  }

  const newShift = {
    id: Math.max(0, ...shifts.map(s => s.id)) + 1,
    name,
    code,
    startTime,
    endTime,
    breakDuration: breakMinutes,
    workingHours: Number(
      ((duration - breakMinutes) / 60).toFixed(2)
    ),
    description: req.body.description || ""
  };

  shifts.push(newShift);

  res.status(201).json({
    message: "Shift created successfully",
    shift: newShift
  });
});

// Update shift
app.patch("/api/shifts/:id", (req, res) => {
  const shift = shifts.find(
    item => item.id === Number(req.params.id)
  );

  if (!shift) {
    return res.status(404).json({
      message: "Shift not found"
    });
  }

  const updated = { ...shift };

  const allowedFields = [
    "name",
    "startTime",
    "endTime",
    "breakDuration",
    "description"
  ];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updated[field] = req.body[field];
    }
  }

  const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;

  if (
    !timePattern.test(updated.startTime) ||
    !timePattern.test(updated.endTime)
  ) {
    return res.status(400).json({
      message: "Time must use HH:MM format"
    });
  }

  const breakMinutes = Number(updated.breakDuration);

  if (!Number.isInteger(breakMinutes) || breakMinutes < 0) {
    return res.status(400).json({
      message: "Invalid break duration"
    });
  }

  const toMinutes = time =>
    Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

  let duration = toMinutes(updated.endTime) - toMinutes(updated.startTime);

  if (duration <= 0) {
    duration += 24 * 60;
  }

  if (
    updated.startTime === updated.endTime ||
    breakMinutes >= duration
  ) {
    return res.status(400).json({
      message: "Invalid shift duration or break duration"
    });
  }

  updated.breakDuration = breakMinutes;
  updated.workingHours = Number(
    ((duration - breakMinutes) / 60).toFixed(2)
  );

  Object.assign(shift, updated);

  res.json({
    message: "Shift updated successfully",
    shift
  });
});

// Delete shift
app.delete("/api/shifts/:id", (req, res) => {
  const index = shifts.findIndex(
    item => item.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Shift not found"
    });
  }

  shifts.splice(index, 1);

  res.json({
    message: "Shift deleted successfully"
  });
});

// ==========================================
// SERVER START
// ==========================================

app.listen(PORT, () => {
  console.log(`PeopleCore API running at http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log(`Employees: http://localhost:${PORT}/api/employees`);
  console.log(`Departments: http://localhost:${PORT}/api/departments`);
  console.log(`Attendance: http://localhost:${PORT}/api/attendance`);
  console.log(`Shifts: http://localhost:${PORT}/api/shifts`);
});
