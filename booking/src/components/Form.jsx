import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

//changed original form page to reflect new bits and bobs... (followed example given)

const AddBookingForm = (props) => {

    return (
        <Box
            component="form"
            sx={{
                '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
            }}
            onSubmit={props.submit}
        >
            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="customerName"
                    label="Customer Name"
                    value={props.formState.customerName}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="service"
                    label="Service"
                    value={props.formState.service}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="date"
                    label="Date"
                    value={props.formState.date}
                    slotProps={{ inputLabel: { shrink: true } }}
                    type="date"
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="time"
                    label="Time"
                    value={props.formState.time}
                    slotProps={{ inputLabel: { shrink: true } }}
                    type="time"
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    select
                    name="priority"
                    label="Priority"
                    value={props.formState.priority}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    <MenuItem key={"Low"} value={"Low"}> Low </MenuItem>
                    <MenuItem key={"Medium"} value={"Medium"}> Medium </MenuItem>
                    <MenuItem key={"High"} value={"High"}> High </MenuItem>
                </TextField>
            </div>

            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{
                        m: 1,
                        p: 1,
                        width: '95%'
                    }}
                >
                    Add Booking
                </Button>
            </div>
        </Box>

    )
};

export default AddBookingForm;

