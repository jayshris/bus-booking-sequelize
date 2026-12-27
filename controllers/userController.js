const { User } = require('../models');

// POST /users - Create a new user
const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await User.create({
            name,
            email
        });

        res.status(201).json({
            message: 'User created successfully',
            user
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error creating user',
            error: error.message
        });
    }
};

// GET /users - Get all users
const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();

        res.status(200).json({
            message: 'Users retrieved successfully',
            users
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving users',
            error: error.message
        });
    }
};

module.exports = {
    createUser,
    getUsers
};