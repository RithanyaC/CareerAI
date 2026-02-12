const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const CareerPath = sequelize.define('CareerPath', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id'
        }
    },
    roleTitle: {
        type: DataTypes.STRING,
        allowNull: false
    },
    skills: {
        type: DataTypes.TEXT, // Skills used to generate this
        allowNull: true
    },
    roadmap: {
        type: DataTypes.JSON, // Store the roadmap steps as JSON
        allowNull: true
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'In Progress' // e.g., 'In Progress', 'Completed'
    },
    timestamp: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

User.hasMany(CareerPath, { foreignKey: 'userId' });
CareerPath.belongsTo(User, { foreignKey: 'userId' });

module.exports = CareerPath;
