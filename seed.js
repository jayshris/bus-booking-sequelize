const sequelize = require('./config/database');
const { User, Bus } = require('./models');

const insertSampleData = async () => {
    try {
        await sequelize.authenticate();

        console.log('Database connected successfully');

        await sequelize.sync();

        // Insert 3 users
        await User.bulkCreate([
            {
                name: 'MS Dhoni',
                email: 'dhoni@gmail.com'
            },
            {
                name: 'Virat Kohli',
                email: 'virat@gmail.com'
            },
            {
                name: 'Rohit Sharma',
                email: 'rohit@gmail.com'
            }
        ]);

        // Insert 2 buses
        await Bus.bulkCreate([
            {
                busNumber: 'MH12AB1234',
                totalSeats: 50,
                availableSeats: 30
            },
            {
                busNumber: 'MH14CD5678',
                totalSeats: 40,
                availableSeats: 15
            }
        ]);

        console.log('Sample data inserted successfully');

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await sequelize.close();
    }
};

insertSampleData();