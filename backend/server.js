require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./database');
const app = express();

const userRoutes = require('./routes/userRoutes');
const questionnaireRoutes = require('./routes/questionnaireRoutes');
const recommendationsRoutes = require('./routes/recommendationsRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const psychologistRoutes = require('./routes/psychologistRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

app.use(cors({ 
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
})); 

app.use(express.json());



app.use('/api/images', express.static(path.join(__dirname, 'images')));

app.use('/api', userRoutes);
app.use('/api', questionnaireRoutes);
app.use('/api', recommendationsRoutes);
app.use('/api', protectedRoutes);
app.use('/api', psychologistRoutes);
app.use('/api', appointmentRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the Mental Health API!');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something broke!' });
});

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error("Failed to connect to the database:", err);
        process.exit(1);
    });