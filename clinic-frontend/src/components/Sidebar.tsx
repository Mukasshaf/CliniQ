import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  History,
  User,
  Users,
  Clock,
  LogOut,
  CreditCard,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from './ui/button';

export function Sidebar() {
  const { user, logout } = useAuth();

  const patientLinks = [
    { to: '/patient', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/patient/book', icon: Calendar, label: 'Book Appointment' },
    { to: '/patient/history', icon: History, label: 'History' },
    { to: '/patient/billing', icon: CreditCard, label: 'Billing' },
    { to: '/patient/profile', icon: User, label: 'Profile' },
  ];

  const doctorLinks = [
    { to: '/doctor', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/doctor/schedule', icon: Clock, label: 'Schedule' },
    { to: '/doctor/patients', icon: Users, label: 'Patients' },
  ];

  const receptionistLinks = [
    { to: '/doctor', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/receptionist/book', icon: Calendar, label: 'Book Appointment' },
    { to: '/receptionist/billing', icon: CreditCard, label: 'Billing' },
    { to: '/doctor/patients', icon: Users, label: 'Patients' },
  ];

  const adminLinks = [
    { to: '/admin', icon: ShieldCheck, label: 'Admin Overview' },
    { to: '/doctor', icon: LayoutDashboard, label: 'All Appointments' },
    { to: '/receptionist/book', icon: Calendar, label: 'Book Appointment' },
    { to: '/receptionist/billing', icon: CreditCard, label: 'Manage Billing' },
    { to: '/doctor/patients', icon: Users, label: 'All Patients' },
    { to: '/doctor/schedule', icon: Clock, label: 'Schedules' },
  ];

  let links = patientLinks;
  if (user?.role === 'Doctor') links = doctorLinks;
  if (user?.role === 'Receptionist' || user?.role === 'Admin') links = receptionistLinks;
  if (user?.role === 'Admin') links = adminLinks;

  return (
    <aside className="w-64 h-screen sticky top-0 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div>
            <h2 className="font-bold text-lg">CliniQ</h2>
            <p className="text-xs text-muted-foreground">Clinic System</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 min-h-0 overflow-y-auto p-4">
        <ul className="space-y-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`
                }
              >
                <link.icon className="w-5 h-5" />
                <span className="font-medium">{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="mt-auto p-4 border-t border-border bg-card">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive"
          onClick={logout}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </Button>
      </div>
    </aside>
  );
}
