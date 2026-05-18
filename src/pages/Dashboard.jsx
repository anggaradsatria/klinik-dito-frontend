import { useState, useEffect } from 'react';

function Dashboard() {
    const [bookings, setBookings] = useState([]);
    const [loggedIn, setLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'dito' && password === 'klinik123') {
            setLoggedIn(true);
        } else {
            alert('Username atau password salah!');
        }
    };

    useEffect(() => {
        if (loggedIn) {
            fetch('https://klinik-dito-backend-production.up.railway.app/api/bookings')
                .then(res => res.json())
                .then(data => setBookings(data));
        }
    }, [loggedIn]);

    if (!loggedIn) {
        return (
            <div>
                <h1>Login Admin</h1>
                <form onSubmit={handleLogin}>
                    <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                    <button type="submit">Login</button>
                </form>
            </div>
        );
    }

    return (
        <div>
            <h1>Dashboard Booking</h1>
            <p>Total booking: {bookings.length}</p>
            <table>
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>No HP</th>
                        <th>Treatment</th>
                        <th>Tanggal</th>
                        <th>Jam</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map((b) => (
                        <tr key={b._id}>
                            <td>{b.nama}</td>
                            <td>{b.telp}</td>
                            <td>{b.treatment}</td>
                            <td>{b.tanggal}</td>
                            <td>{b.jam}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;