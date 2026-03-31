import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-3d79fc42/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all employees
app.get("/make-server-3d79fc42/employees", async (c) => {
  try {
    const employees = await kv.get("talent_matrix_employees");
    
    if (!employees) {
      // Return initial 24 employees if none exist
      // Using indices (0, 1, 2) instead of labels so they're dynamic and adapt to config changes
      const initialEmployees = [
        // Performance: 0 (first label), Potential: 0 (first label) - bottom-left - 3 people
        { id: '1', name: 'Wyatt Keijzer', role: 'Junior Designer', performanceIndex: 0, potentialIndex: 0, initials: 'WK', color: '#1482cc' },
        { id: '2', name: 'Megan Vermeer', role: 'Stagiair', performanceIndex: 0, potentialIndex: 0, initials: 'MV', color: '#ca7900', avatarUrl: 'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0JTIwb2ZmaWNlfGVufDF8fHx8MTc3Mzc1Mjc5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '3', name: 'Elias Wolters', role: 'Stagiair', performanceIndex: 0, potentialIndex: 0, initials: 'EW', color: '#2d7048' },
        
        // Performance: 0, Potential: 1 (middle-left) - 3 people
        { id: '4', name: 'Sarah de Jong', role: 'Junior Ontwikkelaar', performanceIndex: 0, potentialIndex: 1, initials: 'SJ', color: '#cc334c', avatarUrl: 'https://images.unsplash.com/photo-1641808895769-29e63aa2f066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIweG91bmclMjB3b21hbnxlbnwxfHx8fDE3NzM3NTc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '5', name: 'David Bakker', role: 'Trainee', performanceIndex: 0, potentialIndex: 1, initials: 'DB', color: '#2d7048' },
        { id: '6', name: 'Lars van den Berg', role: 'Junior Analist', performanceIndex: 0, potentialIndex: 1, initials: 'LB', color: '#1482cc', avatarUrl: 'https://images.unsplash.com/photo-1758876204244-930299843f07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGBhbiUyMG9mZmljZXxlbnwxfHx8fDE3NzM3NTc3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        
        // Performance: 0, Potential: 2 (top-left) - 3 people
        { id: '7', name: 'Sophie Visser', role: 'Talentvolle Starter', performanceIndex: 0, potentialIndex: 2, initials: 'SV', color: '#6154a5', avatarUrl: 'https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwb2ZmaWNlfGVufDF8fHx8MTc3Mzc1Mjc5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '8', name: 'Bram Mulder', role: 'High Potential Trainee', performanceIndex: 0, potentialIndex: 2, initials: 'BM', color: '#1482cc' },
        { id: '24', name: 'Mees Brouwer', role: 'Architect', performanceIndex: 0, potentialIndex: 2, initials: 'MB', color: '#ca7900' },
        
        // Performance: 1, Potential: 0 (bottom-middle) - 3 people
        { id: '9', name: 'Emma Smit', role: 'Medewerker', performanceIndex: 1, potentialIndex: 0, initials: 'ES', color: '#ca7900', avatarUrl: 'https://images.unsplash.com/photo-1752649935693-82ec81b7c1bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwd29ya3BsYWNlfGVufDF8fHx8MTc3Mzc1Nzc3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '10', name: 'Daan Jansen', role: 'Support Medewerker', performanceIndex: 1, potentialIndex: 0, initials: 'DJ', color: '#cc334c', avatarUrl: 'https://images.unsplash.com/photo-1762522927402-f390672558d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBoZWFkc2hvdCUyMG1hbGUlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczNjkwMDIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '11', name: 'Julia de Wit', role: 'Administratief Medewerker', performanceIndex: 1, potentialIndex: 0, initials: 'JW', color: '#2d7048', avatarUrl: 'https://images.unsplash.com/photo-1758598306913-5cd682b9e53b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzd29tYW58ZW58MXx8fHwxNzczNzU3NzcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        
        // Performance: 1, Potential: 1 (middle-middle) - 2 people
        { id: '12', name: 'Thijs Meyer', role: 'Developer', performanceIndex: 1, potentialIndex: 1, initials: 'TM', color: '#1482cc' },
        { id: '13', name: 'Lisa Bak', role: 'HR Manager', performanceIndex: 1, potentialIndex: 1, initials: 'LB', color: '#6154a5' },
        
        // Performance: 1, Potential: 2 (top-middle) - 3 people
        { id: '14', name: 'Milan Vos', role: 'Sales Medewerker', performanceIndex: 1, potentialIndex: 2, initials: 'MV', color: '#ca7900', avatarUrl: 'https://images.unsplash.com/photo-1652471943570-f3590a4e52ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhlYWRzaG90JTIwbWFuJTIwc3VpdHxlbnwxfHx8fDE3NzM3NTc3NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '15', name: 'Tess Bosch', role: 'Content Specialist', performanceIndex: 1, potentialIndex: 2, initials: 'TB', color: '#cc334c' },
        { id: '16', name: 'Sem Dekker', role: 'Data Analist', performanceIndex: 1, potentialIndex: 2, initials: 'SD', color: '#2d7048', avatarUrl: 'https://images.unsplash.com/photo-1644269444230-c6d1f2722e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBwb3J0cmFpdCUyMG1hbGUlMjBlbXBsb3llZXxlbnwxfHx8fDE3NzM3NTc3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        
        // Performance: 2, Potential: 0 (bottom-right) - 3 people
        { id: '17', name: 'Zoë van Dijk', role: 'Specialist', performanceIndex: 2, potentialIndex: 0, initials: 'ZD', color: '#1482cc' },
        { id: '18', name: 'Jesse van Leeuwen', role: 'Expert Medewerker', performanceIndex: 2, potentialIndex: 0, initials: 'JL', color: '#6154a5' },
        { id: '19', name: 'Noa Groot', role: 'Senior Specialist', performanceIndex: 2, potentialIndex: 0, initials: 'NG', color: '#ca7900' },
        
        // Performance: 2, Potential: 1 (middle-right) - 2 people
        { id: '20', name: 'Levi Schouten', role: 'Senior Developer', performanceIndex: 2, potentialIndex: 1, initials: 'LS', color: '#cc334c' },
        { id: '21', name: 'Eva van Dam', role: 'Senior Consultant', performanceIndex: 2, potentialIndex: 1, initials: 'ED', color: '#2d7048' },
        
        // Performance: 2, Potential: 2 (top-right) - 3 people
        { id: '22', name: 'Luuk Willems', role: 'Teamlead', performanceIndex: 2, potentialIndex: 2, initials: 'LW', color: '#1482cc', avatarUrl: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIwbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MzY0NjMyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
        { id: '23', name: 'Mila Smits', role: 'Scrum Master', performanceIndex: 2, potentialIndex: 2, initials: 'MS', color: '#6154a5' },
        { id: '25', name: 'Anna Jansen', role: 'Product Owner', performanceIndex: 2, potentialIndex: 2, initials: 'AJ', color: '#2d7048' }
      ];
      
      console.log('Initializing database with 24 employees using dynamic indices');
      
      // Save initial employees to database
      await kv.set("talent_matrix_employees", initialEmployees);
      return c.json(initialEmployees);
    }
    
    console.log('Returning existing employees from database:', employees.length);
    return c.json(employees);
  } catch (error) {
    console.log("Error fetching employees from database:", error);
    return c.json({ error: "Failed to fetch employees" }, 500);
  }
});

// Add a new employee
app.post("/make-server-3d79fc42/employees", async (c) => {
  try {
    const newEmployee = await c.req.json();
    const employees = await kv.get("talent_matrix_employees") || [];
    
    employees.push(newEmployee);
    await kv.set("talent_matrix_employees", employees);
    
    return c.json(newEmployee, 201);
  } catch (error) {
    console.log("Error adding employee to database:", error);
    return c.json({ error: "Failed to add employee" }, 500);
  }
});

// Update an employee
app.put("/make-server-3d79fc42/employees/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updatedEmployee = await c.req.json();
    const employees = await kv.get("talent_matrix_employees") || [];
    
    const index = employees.findIndex((e: any) => e.id === id);
    if (index === -1) {
      return c.json({ error: "Employee not found" }, 404);
    }
    
    employees[index] = updatedEmployee;
    await kv.set("talent_matrix_employees", employees);
    
    return c.json(updatedEmployee);
  } catch (error) {
    console.log("Error updating employee in database:", error);
    return c.json({ error: "Failed to update employee" }, 500);
  }
});

// Delete an employee
app.delete("/make-server-3d79fc42/employees/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const employees = await kv.get("talent_matrix_employees") || [];
    
    const filteredEmployees = employees.filter((e: any) => e.id !== id);
    await kv.set("talent_matrix_employees", filteredEmployees);
    
    return c.json({ success: true });
  } catch (error) {
    console.log("Error deleting employee from database:", error);
    return c.json({ error: "Failed to delete employee" }, 500);
  }
});

Deno.serve(app.fetch);