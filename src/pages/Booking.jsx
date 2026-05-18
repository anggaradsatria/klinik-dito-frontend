import { useState } from 'react';

function Booking() {
    const [form, setForm] = useState({
        nama: '', telp: '', treatment: '', tanggal: '', jam: ''
    });
    const [sukses, setSukses] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('https://klinik-dito-backend-production.up.railway.app/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });
        setSukses(true);
        setForm({ nama: '', telp: '', treatment: '', tanggal: '', jam: '' });
    };

    return (
        <div>
            <h1>Booking Treatment</h1>
            {sukses && <p>Booking berhasil! Kami akan menghubungi Anda.</p>}
            <form onSubmit={handleSubmit}>
                <input placeholder="Nama" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})} required />
                <input placeholder="No HP" value={form.telp} onChange={e => setForm({...form, telp: e.target.value})} required />
                <select value={form.treatment} onChange={e => setForm({...form, treatment: e.target.value})} required>
                    <option value="">Pilih Treatment</option>
                    <option value="Facial Basic">Facial Basic - Rp 150.000</option>
                    <option value="Facial Premium">Facial Premium - Rp 300.000</option>
                    <option value="Botox">Botox - Rp 800.000</option>
                    <option value="Filler">Filler - Rp 1.200.000</option>
                </select>
                <input type="date" value={form.tanggal} onChange={e => setForm({...form, tanggal: e.target.value})} required />
                <input type="time" value={form.jam} onChange={e => setForm({...form, jam: e.target.value})} required />
                <button type="submit">Booking Sekarang</button>
            </form>
        </div>
    );
}

export default Booking;