const sequelize = require('../config/database');
const User = require('./User');
const History = require('./History');
const CareerPath = require('./CareerPath');

const db = {
    sequelize,
    User,
    History,
    CareerPath
};

module.exports = db;
