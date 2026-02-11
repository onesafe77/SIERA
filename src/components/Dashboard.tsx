import React from 'react';
import {
    LayoutDashboard,
    ClipboardCheck,
    History,
    Settings,
    LogOut,
    Bell,
    Search,
    ChevronRight,
    Truck,
    AlertTriangle,
    CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const Dashboard: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    const stats = [
        { label: 'Pending Inspections', value: '12', color: 'orange', icon: AlertTriangle },
        { label: 'Completed Today', value: '45', color: 'green', icon: CheckCircle2 },
        { label: 'Active Units', value: '128', color: 'blue', icon: Truck },
    ];

    const recentActivity = [
        { id: '#TR-2024-001', unit: 'DT-402', type: 'Daily Inspection', status: 'Completed', time: '10 mins ago' },
        { id: '#TR-2024-002', unit: 'EX-105', type: 'Pre-Start Check', status: 'Pending', time: '25 mins ago' },
        { id: '#TR-2024-003', unit: 'LV-008', type: 'Maintenance', status: 'In Progress', time: '1 hour ago' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-bg)' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                background: 'var(--color-surface)',
                borderRight: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 10
            }}>
                <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--color-border)' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}>
                        <img src={logo} alt="P2H Pro" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <span style={{ fontWeight: '700', fontSize: '1.25rem', color: 'var(--color-primary)' }}>P2H Pro</span>
                </div>

                <nav style={{ flex: 1, padding: '1rem' }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-text-light)', padding: '0.75rem 0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Menu</p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <li>
                            <a href="#" className="btn-sidebar active" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-primary)',
                                background: '#eff6ff',
                                textDecoration: 'none',
                                fontWeight: '500'
                            }}>
                                <LayoutDashboard size={20} /> Dashboard
                            </a>
                        </li>
                        <li>
                            <a href="#" className="btn-sidebar" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-light)',
                                textDecoration: 'none',
                                fontWeight: '500',
                                transition: 'all 0.2s'
                            }}>
                                <ClipboardCheck size={20} /> Inspections
                            </a>
                        </li>
                        <li>
                            <a href="#" className="btn-sidebar" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-light)',
                                textDecoration: 'none',
                                fontWeight: '500',
                                transition: 'all 0.2s'
                            }}>
                                <History size={20} /> History
                            </a>
                        </li>
                        <li>
                            <a href="#" className="btn-sidebar" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-light)',
                                textDecoration: 'none',
                                fontWeight: '500',
                                transition: 'all 0.2s'
                            }}>
                                <Settings size={20} /> Settings
                            </a>
                        </li>
                    </ul>
                </nav>

                <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)' }}>
                    <button onClick={handleLogout} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--color-text-light)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '260px', flex: 1, padding: '2rem' }}>
                {/* Topbar */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-primary)' }}>Dashboard</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>Welcome back, Operator.</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
                            <input
                                type="text"
                                placeholder="Search units..."
                                style={{
                                    padding: '0.6rem 1rem 0.6rem 2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    width: '240px',
                                    fontSize: '0.875rem'
                                }}
                            />
                        </div>
                        <button style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
                            <Bell size={20} color="var(--color-text-light)" />
                            <span style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', background: 'red', borderRadius: '50%', border: '2px solid white' }}></span>
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600' }}>OP</div>
                            <div style={{ display: 'none' }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Operator</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                    {stats.map((stat, index) => (
                        <div key={index} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '12px',
                                background: stat.color === 'blue' ? '#eff6ff' : stat.color === 'green' ? '#f0fdf4' : '#fff7ed',
                                color: stat.color === 'blue' ? '#3b82f6' : stat.color === 'green' ? '#22c55e' : '#f97316',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <stat.icon size={28} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-primary)' }}>{stat.value}</h3>
                                <p style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Activity */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                    <div className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: 'var(--color-primary)' }}>Recent Inspections</h3>
                            <button style={{ color: 'var(--color-accent)', background: 'none', border: 'none', fontWeight: '500', cursor: 'pointer' }}>View All</button>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>
                                    <th style={{ padding: '0.75rem 0', color: 'var(--color-text-light)', fontWeight: '500', fontSize: '0.875rem' }}>ID</th>
                                    <th style={{ padding: '0.75rem 0', color: 'var(--color-text-light)', fontWeight: '500', fontSize: '0.875rem' }}>Unit</th>
                                    <th style={{ padding: '0.75rem 0', color: 'var(--color-text-light)', fontWeight: '500', fontSize: '0.875rem' }}>Type</th>
                                    <th style={{ padding: '0.75rem 0', color: 'var(--color-text-light)', fontWeight: '500', fontSize: '0.875rem' }}>Status</th>
                                    <th style={{ padding: '0.75rem 0', color: 'var(--color-text-light)', fontWeight: '500', fontSize: '0.875rem' }}>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentActivity.map((item, index) => (
                                    <tr key={index} style={{ borderBottom: index !== recentActivity.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                                        <td style={{ padding: '1rem 0', fontWeight: '500', color: 'var(--color-primary)' }}>{item.id}</td>
                                        <td style={{ padding: '1rem 0', color: 'var(--color-text)' }}>{item.unit}</td>
                                        <td style={{ padding: '1rem 0', color: 'var(--color-text)' }}>{item.type}</td>
                                        <td style={{ padding: '1rem 0' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: '600',
                                                background: item.status === 'Completed' ? '#dcfce7' : item.status === 'Pending' ? '#fff7ed' : '#e0f2fe',
                                                color: item.status === 'Completed' ? '#166534' : item.status === 'Pending' ? '#c2410c' : '#0369a1'
                                            }}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem 0', color: 'var(--color-text-light)', fontSize: '0.875rem' }}>{item.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Quick Actions */}
                    <div className="card" style={{ height: 'fit-content' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>Quick Actions</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <button onClick={() => navigate('/p2h-inspection')} className="btn btn-primary" style={{ width: '100%', justifyContent: 'space-between' }}>
                                Start New Inspection <ChevronRight size={16} />
                            </button>
                            <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'space-between' }}>
                                Report Maintenance <ChevronRight size={16} />
                            </button>
                            <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'space-between' }}>
                                View Schedule <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
