const express = require('express');
const mongoose = require('mongoose');
const Member = require('./Member');
require('dotenv').config(); 

const app = express();
app.use(express.json());


const mongoURI = process.env.MONGODB_URI;

mongoose.connect(mongoURI)
    .then(() => console.log('Successfully connected to MongoDB!'))
    .catch((err) => console.error('Error connecting to MongoDB:', err));

app.post('/register', async (req, res) => {
    try {
        const { fullName, email, occupation, phoneNumber } = req.body;

        const newMember = new Member({
            fullName: fullName,
            email: email,
            occupation: occupation,
            phoneNumber: phoneNumber
        });

        const savedMember = await newMember.save();

        res.status(201).json({ 
            message: 'Registration successful!', 
            member: savedMember 
        });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ 
            message: 'Failed to register member.', 
            error: error.message 
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});