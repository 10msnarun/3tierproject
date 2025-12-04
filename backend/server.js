const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 5001;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read data from JSON file
async function readData() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    return [];
  }
}

// Helper function to write data to JSON file
async function writeData(data) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing data file:', error);
    return false;
  }
}

// Root route - THIS IS IMPORTANT
// Root route - Update this
app.get('/', (req, res) => {
  res.json({ 
    message: 'Luxe Voyage API is running',
    endpoints: {
      destinations: {
        GET: '/destinations',
        POST: '/destinations'
      },
      contacts: {
        GET: '/contacts',
        POST: '/contacts'
      }
    }
  });
});

// GET all destinations
app.get('/destinations', async (req, res) => {
  try {
    const destinations = await readData();
    res.status(200).json(destinations);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching destinations', 
      error: error.message 
    });
  }
});

// POST new destination
app.post('/destinations', async (req, res) => {
  try {
    const { title, location, imageURL, description, rating } = req.body;

    if (!title || !location || !imageURL || !description) {
      return res.status(400).json({ 
        message: 'Missing required fields: title, location, imageURL, description' 
      });
    }

    const destinations = await readData();
    
    const newId = destinations.length > 0 
      ? Math.max(...destinations.map(d => d.id)) + 1 
      : 1;

    const newDestination = {
      id: newId,
      title,
      location,
      imageURL,
      description,
      rating: rating || 4.5
    };

    destinations.push(newDestination);
    const success = await writeData(destinations);

    if (success) {
      res.status(201).json({
        message: 'Destination created successfully',
        destination: newDestination
      });
    } else {
      res.status(500).json({ message: 'Error saving destination' });
    }
  } catch (error) {
    res.status(500).json({ 
      message: 'Error creating destination', 
      error: error.message 
    });
  }
});


// GET all contacts
app.get('/contacts', async (req, res) => {
  try {
    const CONTACTS_FILE = path.join(__dirname, 'contacts.json');
    const data = await fs.readFile(CONTACTS_FILE, 'utf8');
    const contacts = JSON.parse(data);
    res.status(200).json(contacts);
  } catch (error) {
    res.status(200).json([]);
  }
});

// POST new contact
app.post('/contacts', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, email, message' 
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        message: 'Invalid email format' 
      });
    }

    const CONTACTS_FILE = path.join(__dirname, 'contacts.json');
    
    let contacts = [];
    try {
      const data = await fs.readFile(CONTACTS_FILE, 'utf8');
      contacts = JSON.parse(data);
    } catch (error) {
      contacts = [];
    }

    const newId = contacts.length > 0 
      ? Math.max(...contacts.map(c => c.id)) + 1 
      : 1;

    const newContact = {
      id: newId,
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
      status: 'new',
      createdAt: new Date().toISOString()
    };

    contacts.push(newContact);
    
    await fs.writeFile(CONTACTS_FILE, JSON.stringify(contacts, null, 2), 'utf8');

    res.status(201).json({
      message: 'Contact form submitted successfully!',
      contact: newContact
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error submitting contact form', 
      error: error.message 
    });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`✈️  Luxe Voyage Backend running on http://localhost:${PORT}`);
  console.log(`📡 API Endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/`);
  console.log(`   GET  http://localhost:${PORT}/destinations`);
  console.log(`   POST http://localhost:${PORT}/destinations`);
});