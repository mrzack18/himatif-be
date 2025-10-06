require('dotenv').config();
const PORT = process.env.PORT || 4000;
const express = require('express');

const usersRoutes = require('./routes/users');
const middlewareLogRequest = require('./middleware/logs');
const basicAuth = require('./middleware/basicAuth');

const app = express();

app.use(basicAuth);

app.use(middlewareLogRequest);
app.use(express.json());

app.use('/users', usersRoutes);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})