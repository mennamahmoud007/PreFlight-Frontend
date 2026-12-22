import { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router';
import './AppLayout.css';

function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleNavigation = () => {
        if (window.matchMedia('(max-width: 900px)').matches) {
            setSidebarOpen(false);
        }
    };

    return (
        <div className="app-layout">
            <aside className={sidebarOpen ? 'sidebar' : 'sidebar sidebar-collapsed'}>
                <div className="sidebar-header">
                    <Link to="/" className="logo-link" onClick={handleNavigation}>
                        <div className="logo">
                            <div className="logo-icon">
                                <img src="/preflight.png" alt="" />
                            </div>
                            <span className="logo-label">PREFLIGHT</span>
                        </div>
                    </Link>

                    <button
                        type="button"
                        className="sidebar-toggle"
                        onClick={() => setSidebarOpen((open) => !open)}
                        aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                        aria-expanded={sidebarOpen}
                        aria-controls="app-navigation"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                <div className="runway-line" />

                <div className="navigation-title">Navigation</div>

                <nav className="navigation" id="app-navigation">
                    <NavLink
                        to="/overview"
                        aria-label="Overview"
                        title="Overview"
                        onClick={handleNavigation}
                    >
                        <span>
                            <svg className="nav-icon stroke-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                                <rect x="3" y="3" width="8" height="8" rx="2" />
                                <rect x="13" y="3" width="8" height="8" rx="2" />
                                <rect x="3" y="13" width="8" height="8" rx="2" />
                                <rect x="13" y="13" width="8" height="8" rx="2" />
                            </svg>
                        </span>
                        <span className="navigation-label">Overview</span>
                    </NavLink>

                    <NavLink
                        to="/projects"
                        end
                        aria-label="Projects"
                        title="Projects"
                        onClick={handleNavigation}
                    >
                        <span>
                            <svg className="nav-icon stroke-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                                <rect x="2" y="7" width="20" height="14" rx="3" />
                                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                            </svg>
                        </span>
                        <span className="navigation-label">Projects</span>
                    </NavLink>

                    <NavLink
                        to="/projects/new"
                        aria-label="New Project"
                        title="New Project"
                        onClick={handleNavigation}
                    >
                        <span>
                            <svg className="nav-icon stroke-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                                <circle cx="12" cy="12" r="9" />
                                <line x1="12" y1="8" x2="12" y2="16" />
                                <line x1="8" y1="12" x2="16" y2="12" />
                            </svg>
                        </span>
                        <span className="navigation-label">New Project</span>
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <span className="footer-accent">Don't launch blind.</span>
                </div>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}

export default AppLayout;