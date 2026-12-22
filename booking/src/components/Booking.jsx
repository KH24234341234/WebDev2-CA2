import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

const Booking = (props) => {
    const bookingDate = props.date
        ? new Date(props.date).toLocaleDateString()
        : 'Not set';

    return (
        <Grid
            key={props._id || props.id}
            size={{ xs: 12, md: 4 }}
        >
            <Card
                sx={{
                    backgroundColor:
                        props.status === 'confirmed' ? 'lightgreen' : 'lightblue',
                    padding: '20px'
                }}
            >
                <CardHeader
                    title={props.customerName}
                    sx={{
                        backgroundColor: 'white',
                        borderRadius: '3px',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                />

                <CardContent>
                    <Box sx={{ textAlign: 'center', padding: '10px' }}>
                        <Typography variant="subtitle1">
                            Service: {props.service}
                        </Typography>
                        <Typography variant="subtitle2">
                            Date: {bookingDate}
                        </Typography>
                        <Typography variant="subtitle2">
                            Time: {props.time || 'Not set'}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '10px',
                            mb: '20px'
                        }}
                    >
                        <Chip label={props.status || 'pending'} />
                        {props.priority && <Chip label={props.priority} />}
                    </Box>
                </CardContent>

                <CardActions sx={{ justifyContent: 'space-between', padding: '20px' }}>
                    {props.status !== 'confirmed' && (
                        <Button
                            variant="contained"
                            size="small"
                            color="success"
                            onClick={props.confirmBooking}
                        >
                            Confirm
                        </Button>
                    )}

                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteBooking}
                    >
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>
    );
};

export default Booking;

