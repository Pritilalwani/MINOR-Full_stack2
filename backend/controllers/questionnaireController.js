const Responses = require('../models/responses');

exports.submitResponse = async (req, res) => {
    const { userId, question1, question2, question3, feedback } = req.body;

    if (!userId || !question1 || !question2 || !question3) {
        return res.status(400).json({ message: 'All fields except feedback are required.' });
    }

    if (userId.length !== 24) {
        return res.status(400).json({ message: 'Invalid user ID' });
    }

    try {
        const response = await Responses.create({
            userId,
            question1,
            question2,
            question3,
            feedback,
        });

        res.status(201).json({ message: 'Response saved successfully!', data: response });
    } catch (error) {
        console.error('Error saving response:', error);
        res.status(500).json({ error: 'An error occurred while saving the response.' });
    }
};

exports.checkUserExists = async (req, res) => {
    const { userId } = req.query;

    if (!userId) {
        return res.status(400).json({ message: 'UserID is required.' });
    }

    try {
        const user = await Responses.findOne({userId});
        if (user) {
            return res.status(200).json({ exists: true, user });
        } else {
            return res.status(404).json({ exists: false, message: 'User not found.' });
        }
    } catch (error) {
        console.error('Error checking user existence:');
        return res.status(500).json({ message: 'An error occurred while checking user existence.'});
    }
};
