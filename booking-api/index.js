import dotenv from 'dotenv';
import express from 'express';
import bookingsRouter from './api/bookings';
import './db';
import cors from 'cors';
import usersRouter from './api/users';
import authenticate from './authenticate';

dotenv.config();

const app = express();

const errHandler = (err, req, res, next) => {
  /* if the error in development then send stack trace to display whole error,
  if it's in production then just send error message  */
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const port = process.env.PORT;

app.use(cors());

app.use(express.static('public'));

app.use(express.json());


//app.use('/api/bookings', bookingsRouter);

app.use("/api/bookings", authenticate, bookingsRouter);


//Users router
app.use('/api/users', usersRouter);

app.use(errHandler);


app.listen(port, () => {
  console.info(`Server running at ${port}`);
});


