import Booking from '../components/Booking';
import AddBookingForm from '../components/Form';
import { useState, useEffect } from 'react';
import {
  getBookings,
  addBooking,
  deleteBooking,
  updateBooking
} from '../api/booking-api';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function BookingsPage() {
  const [bookingState, setBookingState] = useState({ bookings: [] });

  useEffect(() => {
    getBookings().then(bookings => {
      setBookingState({ bookings });
    });
  }, []);

  const [formState, setFormState] = useState({
    customerName: '',
    service: '',
    date: '',
    time: '',
    priority: 'Low',
    status: 'pending'
  });

  const confirmHandler = async (bookingIndex) => {
    const bookings = [...bookingState.bookings];
    const updatedBooking = {
      ...bookings[bookingIndex],
      status: 'confirmed'
    };

    await updateBooking(updatedBooking);
    bookings[bookingIndex] = updatedBooking;
    setBookingState({ bookings });
  };

  const deleteHandler = async (bookingIndex) => {
    const bookings = [...bookingState.bookings];
    const id = bookings[bookingIndex]._id;

    await deleteBooking(id);
    bookings.splice(bookingIndex, 1);
    setBookingState({ bookings });
  };

  const formChangeHandler = (event) => {
    setFormState({
      ...formState,
      [event.target.name]: event.target.value
    });
  };

  const formSubmitHandler = async (event) => {
    event.preventDefault();

    const newBooking = await addBooking(formState);
    setBookingState({
      bookings: [...bookingState.bookings, newBooking]
    });

    setFormState({
      customerName: '',
      service: '',
      date: '',
      time: '',
      priority: 'Low',
      status: 'pending'
    });
  };

  return (
    <>
      <Container maxWidth="md" component="main">
        <Grid container spacing={5} sx={{ justifyContent: 'center' }}>
          {bookingState.bookings.map((booking, index) => (
            <Booking
              {...booking}
              key={booking._id}
              confirmBooking={() => confirmHandler(index)}
              deleteBooking={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>

      <Container
        component="footer"
        sx={{
          borderTop: theme => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6
        }}
      >
        <Grid container sx={{ justifyContent: 'center' }}>
          <AddBookingForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            formState={formState}
          />
        </Grid>
      </Container>
    </>
  );
}

export default BookingsPage;

