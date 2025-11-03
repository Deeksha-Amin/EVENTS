const express = require('express');
const server = express();
server.use(express.json()); 



let eventIdCounter = 3;
let bookingIdCounter = 3;


let events = [
    { id: 1, title: "AI Fundamentals Workshop", date: "2025-12-15", location: "Online", capacity: 50 },
    { id: 2, title: "Synergia Hackathon", date: "2025-11-28", location: "Campus Hall", capacity: 100 },
];

let bookings = [
    { id: 1, eventId: 1, participantName: "Alice Smith", email: "alice@example.com", status: "Confirmed" },
    { id: 2, eventId: 2, participantName: "Bob Johnson", email: "bob@example.com", status: "Pending" },
];


server.get('/events', (req, res) => {
    console.log(`[GET] Request received for all events. Total: ${events.length}`);
    res.status(200).json(events);
});


server.post('/events/add', (req, res) => {
    const { title, date, location, capacity } = req.body;
    
    if (!title || !date || !location || capacity === undefined) {
        return res.status(400).send("Missing required fields: title, date, location, or capacity.");
    }
    
    const newEvent = {
        id: eventIdCounter++,
        title,
        date,
        location,
        capacity: parseInt(capacity)
    };
    
    events.push(newEvent);
    console.log(`[POST] New event created with ID: ${newEvent.id}`);
    res.status(201).json(newEvent);
});


server.get('/event/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const event = events.find(e => e.id === id);
    
    if (event) {
        res.status(200).json(event);
    } else {
        res.status(404).send(`Event with ID ${id} not found.`);
    }
});


server.put('/event/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const eventIndex = events.findIndex(e => e.id === id);
    
    if (eventIndex === -1) {
        return res.status(404).send(`Event with ID ${id} not found.`);
    }

 
    events[eventIndex] = { 
        ...events[eventIndex], 
        ...req.body,
        id 
    };
    
    console.log(`[PUT] Event ID ${id} updated.`);
    res.status(200).json(events[eventIndex]);
});


server.delete('/event/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = events.length;
    

    events = events.filter(e => e.id !== id);
    
    if (events.length < initialLength) {
        console.log(`[DELETE] Event ID ${id} cancelled.`);
        res.status(200).send(`Event with ID ${id} cancelled successfully.`);
    } else {
        res.status(404).send(`Event with ID ${id} not found.`);
    }
});



server.get('/api/bookings', (req, res) => {
    console.log(`[GET] Request received for all bookings. Total: ${bookings.length}`);
    res.status(200).json(bookings);
});


server.post('/api/bookings', (req, res) => {
    const { eventId, participantName, email } = req.body;
    
    if (!eventId || !participantName || !email) {
        return res.status(400).send("Missing required fields: eventId, participantName, or email.");
    }
    
  
    const event = events.find(e => e.id === eventId);
    if (!event) {
         return res.status(404).send(`Event with ID ${eventId} does not exist. Cannot create booking.`);
    }

    const newBooking = {
        id: bookingIdCounter++,
        eventId,
        participantName,
        email,
        status: "Confirmed" 
    };
    
    bookings.push(newBooking);
    console.log(`[POST] New booking created with ID: ${newBooking.id} for Event ID: ${eventId}`);
    res.status(201).json(newBooking);
});


server.get('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const booking = bookings.find(b => b.id === id);
    
    if (booking) {
        res.status(200).json(booking);
    } else {
        res.status(404).send(`Booking with ID ${id} not found.`);
    }
});


server.put('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookingIndex = bookings.findIndex(b => b.id === id);
    
    if (bookingIndex === -1) {
        return res.status(404).send(`Booking with ID ${id} not found.`);
    }

   
    bookings[bookingIndex] = { 
        ...bookings[bookingIndex], 
        ...req.body,
        id 
    };
    
    console.log(`[PUT] Booking ID ${id} updated.`);
    res.status(200).json(bookings[bookingIndex]);
});


server.delete('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = bookings.length;
    
   
    bookings = bookings.filter(b => b.id !== id);
    
    if (bookings.length < initialLength) {
        console.log(`[DELETE] Booking ID ${id} cancelled.`);
        res.status(200).send(`Booking with ID ${id} cancelled successfully.`);
    } else {
        res.status(404).send(`Booking with ID ${id} not found.`);
    }
});




const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Synergia API server running at http://localhost:${PORT}/`);
    console.log("Endpoints ready: /events, /events/add, /api/bookings, etc.");
});
