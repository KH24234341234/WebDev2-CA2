export const getBookings = async () => {
    const response = await fetch('http://localhost:8080/api/bookings', {
        headers: {
            Authorization: window.localStorage.getItem('token')
        }
    });

    return response.json();
};

export const addBooking = async (data) => {
    const response = await fetch('http://localhost:8080/api/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: window.localStorage.getItem('token')
        },
        body: JSON.stringify(data)
    });

    return response.json();
};

export const deleteBooking = async (id) => {
    return await fetch(`http://localhost:8080/api/bookings/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: window.localStorage.getItem('token')
        }
    });
};

export const updateBooking = async (data) => {
    const response = await fetch(
        `http://localhost:8080/api/bookings/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    );

    return response.json();
};

export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'POST',
        body: JSON.stringify({ username, password })
    });

    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch(
        'http://localhost:8080/api/users?action=register',
        {
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({ username, password })
        }
    );

    return response.json();
};

