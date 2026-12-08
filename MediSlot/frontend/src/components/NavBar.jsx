import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HeartPulse, CalendarPlus, CalendarDays, LogOut, Stethoscope } from 'lucide-react';
import { useAuth } from '../AuthContext';

export default function NavBar() {
  const auth = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const links = auth.role === 'doctor'
    ? [['/doctor', 'Doctor panel', Stethoscope]]
    : [
        ['/book', 'Book visit', CalendarPlus],
        ['/my-appointments', 'My appointments', CalendarDays],
      ];

  return (
    <header>
      <div className='nav'>
        <Link className='brand' to='/' aria-label='MediSlot home'>
          <span className='brand-icon' aria-hidden='true'><HeartPulse /></span>
          Medi<span>Slot</span>
        </Link>
        {auth.token && (
          <>
            <nav aria-label='Main navigation'>
              {links.map(([to, label, Icon]) => (
                <Link
                  key={to}
                  className={location.pathname === to ? 'active' : ''}
                  to={to}
                  aria-current={location.pathname === to ? 'page' : undefined}
                >
                  <Icon size={17} aria-hidden='true' />
                  {label}
                </Link>
              ))}
            </nav>
            <div className='account'>
              <span>{auth.user?.name}</span>
              <button
                className='ghost'
                onClick={() => {
                  auth.logout();
                  navigate('/');
                }}
                aria-label='Sign out'
                title='Sign out'
              >
                <LogOut size={18} aria-hidden='true' />
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
