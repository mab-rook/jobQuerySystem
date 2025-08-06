require('dotenv').config()

const express = require('express');
const app = express();
const path = require('path');
const morgan = require('morgan');
const { createClient } = require('./config/redis');



app.use(express.json());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));

// routes
const job = require('./routes/job');

app.use('/api', job); 


app.get('/', (req, res) => {
  res.send('Job Queue System API is running...');
});


app.listen('1000', ()=>{
    console.log('server started');
});