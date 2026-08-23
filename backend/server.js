const express = require("express");
const cors = require("cors");
const pool = require("./database/db");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Groomvy backend is running!",
  });
});

app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "Database connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("DATABASE ERROR:", error);

    res.status(500).json({
      message: "Database connection failed",
      error: error.message,
    });
  }
});

// GET all clients
app.get("/api/clients", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM clients ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching clients:", error);

    res.status(500).json({
      message: "Failed to fetch clients",
    });
  }
});


// GET one client
app.get("/api/clients/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM clients WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Client not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching client:", error);

    res.status(500).json({
      message: "Failed to fetch client",
    });
  }
});


// CREATE new client
app.post("/api/clients", async (req, res) => {
  try {
    const { name, phone } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        message: "Name and phone are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO clients (name, phone)
       VALUES ($1, $2)
       RETURNING *`,
      [name, phone]
    );

    res.status(201).json({
      message: "Client created successfully",
      client: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating client:", error);

    res.status(500).json({
      message: "Failed to create client",
    });
  }
});


// GET all services
app.get("/api/services", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM services ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching services:", error);

    res.status(500).json({
      message: "Failed to fetch services",
    });
  }
});

// CREATE new service
app.post("/api/services", async (req, res) => {
  try {
    const { name, category, duration, price } = req.body;

    if (!name || !category || !duration || price === undefined) {
      return res.status(400).json({
        message: "All service fields are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO services (name, category, duration, price)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, category, duration, price]
    );

    res.status(201).json({
      message: "Service created successfully",
      service: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating service:", error);

    res.status(500).json({
      message: "Failed to create service",
    });
  }
});

// GET all staff
app.get("/api/staff", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM staff ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching staff:", error);

    res.status(500).json({
      message: "Failed to fetch staff",
    });
  }
});

// CREATE new staff
app.post("/api/staff", async (req, res) => {
  try {
    const { name, role, phone } = req.body;

    if (!name || !role || !phone) {
      return res.status(400).json({
        message: "Name, role and phone are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO staff (name, role, phone)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, role, phone]
    );

    res.status(201).json({
      message: "Staff created successfully",
      staff: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating staff:", error);

    res.status(500).json({
      message: "Failed to create staff",
    });
  }
});

// GET all appointments
app.get("/api/appointments", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id,
        client,
        service,
        staff,
        TO_CHAR(date, 'YYYY-MM-DD') AS date,
        TO_CHAR(time, 'HH24:MI:SS') AS time,
        status,
        created_at
       FROM appointments
       ORDER BY id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching appointments:", error);

    res.status(500).json({
      message: "Failed to fetch appointments",
    });
  }
});


// CREATE new appointment
app.post("/api/appointments", async (req, res) => {
  try {
    const {
      client,
      service,
      staff,
      date,
      time,
    } = req.body;

    if (!client || !service || !staff || !date || !time) {
      return res.status(400).json({
        message: "All appointment fields are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO appointments
       (client, service, staff, date, time)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [client, service, staff, date, time]
    );

    res.status(201).json({
      message: "Appointment created successfully",
      appointment: result.rows[0],
    });

  } catch (error) {
    console.error("Error creating appointment:", error);

    res.status(500).json({
      message: "Failed to create appointment",
    });
  }
});

// GET all sales
app.get("/api/sales", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        id,
        client,
        items,
        amount,
        payment,
        status,
        TO_CHAR(date, 'YYYY-MM-DD') AS date,
        created_at
       FROM sales
       ORDER BY id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching sales:", error);

    res.status(500).json({
      message: "Failed to fetch sales",
    });
  }
});


// CREATE new sale
app.post("/api/sales", async (req, res) => {
  try {
    const {
      client,
      item,
      amount,
      payment,
    } = req.body;

    if (!client || !item || amount === undefined || !payment) {
      return res.status(400).json({
        message: "All sale fields are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO sales
       (client, items, amount, payment, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        client,
        item,
        amount,
        payment,
        "Paid",
      ]
    );

    res.status(201).json({
      message: "Sale created successfully",
      sale: result.rows[0],
    });

  } catch (error) {
    console.error("Error creating sale:", error);

    res.status(500).json({
      message: "Failed to create sale",
    });
  }
});

// GET all inventory products
app.get("/api/inventory", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM inventory ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching inventory:", error);

    res.status(500).json({
      message: "Failed to fetch inventory",
    });
  }
});


// CREATE new inventory product
app.post("/api/inventory", async (req, res) => {
  try {
    const {
      name,
      category,
      stock,
      purchasePrice,
      sellingPrice,
    } = req.body;

    if (
      !name ||
      !category ||
      stock === undefined ||
      purchasePrice === undefined ||
      sellingPrice === undefined
    ) {
      return res.status(400).json({
        message: "All inventory fields are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO inventory
       (name, category, stock, purchase_price, selling_price)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        name,
        category,
        stock,
        purchasePrice,
        sellingPrice,
      ]
    );

    res.status(201).json({
      message: "Product created successfully",
      product: result.rows[0],
    });

  } catch (error) {
    console.error("Error creating inventory product:", error);

    res.status(500).json({
      message: "Failed to create inventory product",
    });
  }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Groomvy server running on port ${PORT}`);
});