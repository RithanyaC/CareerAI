const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const History = sequelize.define('History', {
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
    skills: {
        type: DataTypes.TEXT, // Comma separated string or JSON
        allowNull: false
    },
    areaOfInterest: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    department: {
        type: DataTypes.STRING,
        allowNull: true
    },
    year: {
        type: DataTypes.STRING,
        allowNull: true
    },
    recommendedRole: { // This will store the Skills-based recommendation
        type: DataTypes.STRING,
        allowNull: true
    },
    interestRecommendation: { // This will store the Interest-based recommendation
        type: DataTypes.STRING,
        allowNull: true
    },
    timestamp: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

User.hasMany(History, { foreignKey: 'userId' });
History.belongsTo(User, { foreignKey: 'userId' });

module.exports = History;
