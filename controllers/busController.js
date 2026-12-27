const { Op } = require('sequelize');
const { Bus } = require('../models');

// POST /buses - Create a new bus
const createBus = async (req, res) => {
    try {
        const { busNumber, totalSeats, availableSeats } = req.body;

        const bus = await Bus.create({
            busNumber,
            totalSeats,
            availableSeats
        });

        res.status(201).json({
            message: 'Bus created successfully',
            bus
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error creating bus',
            error: error.message
        });
    }
};

// GET /buses/available/:seats - Get buses by seat availability
const getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        if (!Number.isInteger(seats) || seats < 0) {
            return res.status(400).json({
                message: 'Please provide a valid seat number'
            });
        }

        const buses = await Bus.findAll({
            where: {
                availableSeats: {
                    [Op.gt]: seats
                }
            }
        });

        res.status(200).json({
            message: 'Available buses retrieved successfully',
            buses
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving buses',
            error: error.message
        });
    }
};

module.exports = {
    createBus,
    getAvailableBuses
};