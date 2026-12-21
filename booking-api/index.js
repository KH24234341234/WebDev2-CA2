import dotenv from 'dotenv';
import express from 'express';
import bookingsRouter from './api/bookings';
import './db';


dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.static('public'));

app.use(express.json());


app.use('/api/bookings', bookingsRouter);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});


