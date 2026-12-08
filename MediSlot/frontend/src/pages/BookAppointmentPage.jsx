import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock3,
  HeartPulse,
  MapPin,
  Stethoscope,
  Video,
  Wallet,
  XCircle,
} from 'lucide-react';
import { api, auth, message } from '../api';
import { useAuth } from '../AuthContext';

const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];

export default function BookAppointmentPage() {
  const { token } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    doctorId: '',
    date: new Date().toISOString().slice(0, 10),
    timeSlot: '09:00',
    visitType: 'in-person',
  });

  useEffect(() => {
    api.get('/doctors')
      .then(response => setDoctors(response.data))
      .catch(requestError => setError(message(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const doctor = doctors.find(item => item._id === form.doctorId);
  const fee = doctor
    ? Math.round(doctor.consultationFee * (form.visitType === 'video' ? 0.8 : 1))
    : 0;

  function set(key, value) {
    setForm(current => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setResult('');
    try {
      const response = await api.post('/appointments', form, auth(token));
      setResult(response.data.appointmentNo);
    } catch (requestError) {
      setError(message(requestError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className='page'>
      <div className='page-heading'>
        <span className='eyebrow'>PATIENT PORTAL / BOOKING</span>
        <h1>Book an appointment</h1>
        <p>Choose your specialist and a convenient time for your visit.</p>
      </div>

      <div className='booking-grid'>
        <section className='card booking-form-card' aria-label='Appointment details'>
          <div className='booking-step-heading'>
            <span className='step-number'>01</span>
            <div>
              <h2>Choose your doctor</h2>
              <p className='muted'>Select from our clinic specialists.</p>
            </div>
          </div>

          {loading ? (
            <div className='doctor-list-loading' role='status'>
              <span className='loading-spinner booking-spinner' aria-hidden='true' />
              Loading doctors…
            </div>
          ) : doctors.length ? (
            <div className='doctor-list' aria-label='Available doctors'>
              {doctors.map(item => {
                const selected = form.doctorId === item._id;
                return (
                  <button
                    type='button'
                    disabled={!item.isAvailable}
                    key={item._id}
                    onClick={() => set('doctorId', item._id)}
                    className={`doctor-option ${selected ? 'selected' : ''}`}
                    aria-pressed={selected}
                  >
                    <span className='avatar doctor-avatar'>
                      <Stethoscope size={21} aria-hidden='true' />
                    </span>
                    <span className='doctor-option-content'>
                      <span className='doctor-option-title'>
                        <strong>{item.name}</strong>
                        {selected && <Check size={17} aria-label='Selected' />}
                      </span>
                      <span className='doctor-specialty'>
                        <HeartPulse size={14} aria-hidden='true' />
                        {item.specialization}
                      </span>
                      <span className={`availability-status ${item.isAvailable ? 'is-available' : 'is-unavailable'}`}>
                        {item.isAvailable
                          ? <CalendarCheck size={14} aria-hidden='true' />
                          : <XCircle size={14} aria-hidden='true' />}
                        {item.isAvailable ? 'Available for booking' : 'Currently unavailable'}
                      </span>
                    </span>
                    <span className='doctor-fee'>
                      <small>Consultation</small>
                      <strong>₹{item.consultationFee}</strong>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className='empty booking-empty'>
              <Stethoscope size={28} aria-hidden='true' />
              <p>No doctors are available right now.</p>
            </div>
          )}

          <form onSubmit={submit}>
            <div className='booking-step-heading visit-step-heading'>
              <span className='step-number'>02</span>
              <div>
                <h2>Visit details</h2>
                <p className='muted'>Choose a date, time and consultation type.</p>
              </div>
            </div>

            <div className='booking-date-field'>
              <label htmlFor='appointment-date'>
                <span><CalendarDays size={16} aria-hidden='true' /> Appointment date</span>
                <input
                  id='appointment-date'
                  required
                  type='date'
                  min={new Date().toISOString().slice(0, 10)}
                  value={form.date}
                  onChange={event => set('date', event.target.value)}
                />
              </label>
            </div>

            <fieldset className='booking-choice-group'>
              <legend><Clock3 size={16} aria-hidden='true' /> Select a time</legend>
              <div className='time-slots'>
                {slots.map(slot => (
                  <button
                    key={slot}
                    className={`time-slot ${form.timeSlot === slot ? 'selected' : ''}`}
                    type='button'
                    aria-pressed={form.timeSlot === slot}
                    onClick={() => set('timeSlot', slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className='booking-choice-group visit-type-group'>
              <legend>Consultation type</legend>
              <div className='visit-type-options'>
                <label className={`visit-type-option ${form.visitType === 'in-person' ? 'selected' : ''}`}>
                  <input
                    type='radio'
                    name='visitType'
                    value='in-person'
                    checked={form.visitType === 'in-person'}
                    onChange={event => set('visitType', event.target.value)}
                  />
                  <MapPin size={19} aria-hidden='true' />
                  <span>
                    <strong>In-person</strong>
                    <small>Visit the clinic</small>
                  </span>
                </label>
                <label className={`visit-type-option ${form.visitType === 'video' ? 'selected' : ''}`}>
                  <input
                    type='radio'
                    name='visitType'
                    value='video'
                    checked={form.visitType === 'video'}
                    onChange={event => set('visitType', event.target.value)}
                  />
                  <Video size={19} aria-hidden='true' />
                  <span>
                    <strong>Video visit</strong>
                    <small>Save 20% on your fee</small>
                  </span>
                </label>
              </div>
            </fieldset>

            {error && <div className='error' role='alert'>{error}</div>}
            {result && (
              <div className='success booking-success' role='status'>
                <CheckCircle2 size={19} aria-hidden='true' />
                <span>Appointment booked: <strong>{result}</strong></span>
                <Link to='/my-appointments'>View appointments</Link>
              </div>
            )}
            <button disabled={busy || !doctor} className='primary full booking-submit' type='submit'>
              <CalendarPlus size={19} aria-hidden='true' />
              {busy ? 'Booking appointment…' : 'Confirm appointment'}
            </button>
          </form>
        </section>

        <aside className='card summary booking-summary' aria-label='Live booking summary'>
          <span className='eyebrow'>YOUR VISIT</span>
          <h2>Booking summary</h2>
          <p className='summary-intro'>Review your details before confirming.</p>

          <div className='summary-doctor'>
            <span className='avatar'><Stethoscope size={20} aria-hidden='true' /></span>
            <div>
              <strong>{doctor?.name || 'Choose a doctor'}</strong>
              <span className='muted'>{doctor?.specialization || 'Your specialist will appear here'}</span>
            </div>
          </div>

          <div className='summary-details'>
            <div className='summary-row'>
              <CalendarDays size={17} aria-hidden='true' />
              <span><small>Date</small><strong>{form.date}</strong></span>
            </div>
            <div className='summary-row'>
              <Clock3 size={17} aria-hidden='true' />
              <span><small>Time</small><strong>{form.timeSlot}</strong></span>
            </div>
            <div className='summary-row'>
              {form.visitType === 'video'
                ? <Video size={17} aria-hidden='true' />
                : <MapPin size={17} aria-hidden='true' />}
              <span>
                <small>Visit type</small>
                <strong>{form.visitType === 'video' ? 'Video consultation' : 'In-person consultation'}</strong>
              </span>
            </div>
          </div>

          <div className='summary-total'>
            <div className='summary-total-label'>
              <span><Wallet size={17} aria-hidden='true' /> Consultation fee</span>
              {form.visitType === 'video' && doctor && (
                <small className='discount-note'>20% video visit discount applied</small>
              )}
            </div>
            <strong className='fee' aria-live='polite'>₹{fee}</strong>
          </div>
          <p className='summary-footnote'>Final fee is verified by the clinic when your appointment is booked.</p>
        </aside>
      </div>
    </main>
  );
}
