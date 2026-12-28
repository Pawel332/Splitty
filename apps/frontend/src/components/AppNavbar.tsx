'use client';

import { forwardRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container, Dropdown, Nav, Navbar } from 'react-bootstrap';

type AuthUser = {
  name: string;
  avatarUrl?: string;
};

const MOCK_USER: AuthUser = {
  name: 'Sebastian Markowicz',
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function UserAvatar({
  name,
  avatarUrl,
  size = 28,
}: {
  name: string;
  avatarUrl?: string;
  size?: number;
}) {
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        width={size}
        height={size}
        className="rounded-circle object-fit-cover flex-shrink-0"
        style={{ border: '1px solid var(--splitty-line)' }}
      />
    );
  }

  return (
    <span
      className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 fw-semibold"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${Math.round(size * 0.38)}px`,
        backgroundColor: '#f3f5f4',
        border: '1px solid var(--splitty-line)',
        color: '#111a16',
        letterSpacing: '0.02em',
        lineHeight: 1,
      }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}

function SplittyLogo() {
  return (
    <span className="d-inline-flex align-items-center text-decoration-none" style={{ gap: '2px' }}>
      <svg
        width="38"
        height="36"
        viewBox="0 0 44 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient
            id="splittyCardTop"
            x1="11"
            y1="7"
            x2="40"
            y2="19.3"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0a4d38" />
            <stop offset="100%" stopColor="#14805f" />
          </linearGradient>
          <linearGradient
            id="splittyCardBottom"
            x1="4"
            y1="20.7"
            x2="33"
            y2="33"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0f6a4f" />
            <stop offset="100%" stopColor="#1e9c74" />
          </linearGradient>
        </defs>

        <g transform="rotate(-42 22 20)">
          <path
            d="M11 11.8C11 9.31472 13.0147 7.3 15.5 7.3H35.5C37.9853 7.3 40 9.31472 40 11.8V19.3H11V11.8Z"
            fill="url(#splittyCardTop)"
          />
          <rect x="14.5" y="13.2" width="5.2" height="4" rx="1" fill="#e5c882" />
          <line
            x1="17.1"
            y1="13.2"
            x2="17.1"
            y2="17.2"
            stroke="#0a4d38"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
          <line
            x1="14.5"
            y1="15.2"
            x2="19.7"
            y2="15.2"
            stroke="#0a4d38"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
          <path
            d="M34.2 14.3C34.7 14.8 34.7 15.7 34.2 16.2"
            stroke="#d8f5ea"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          <path
            d="M35.5 13.5C36.4 14.4 36.4 16.1 35.5 17"
            stroke="#d8f5ea"
            strokeWidth="0.95"
            strokeLinecap="round"
          />

          <path
            d="M4 20.7H33V28.2C33 30.6853 30.9853 32.7 28.5 32.7H8.5C6.01472 32.7 4 30.6853 4 28.2V20.7Z"
            fill="url(#splittyCardBottom)"
          />
          <rect x="4" y="22.4" width="29" height="2.8" fill="#093829" />
          <rect
            x="7.5"
            y="27.3"
            width="12"
            height="1.5"
            rx="0.75"
            fill="#9de0c6"
            fillOpacity="0.85"
          />
        </g>
      </svg>

      <span
        className="d-inline-flex align-items-center"
        style={{
          fontSize: '1.35rem',
          fontWeight: 800,
          letterSpacing: '-0.055em',
          lineHeight: 1,
          color: '#111a16',
        }}
      >
        splitty
        <span
          style={{
            display: 'inline-block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#0f6a4f',
            marginLeft: '2px',
            alignSelf: 'flex-end',
            marginBottom: '0.16em',
          }}
        />
      </span>
    </span>
  );
}

type AccountToggleProps = {
  children: React.ReactNode;
  fullWidth?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const AccountToggle = forwardRef<HTMLButtonElement, AccountToggleProps>(
  ({ children, fullWidth, onClick }, ref) => (
    <button
      ref={ref}
      type="button"
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
      }}
      className={`btn btn-link text-decoration-none p-0 d-inline-flex align-items-center gap-2 text-nowrap shadow-none ${
        fullWidth ? 'w-100 justify-content-between py-2' : ''
      }`}
      style={{
        color: '#111a16',
        fontSize: '0.92rem',
        fontWeight: 500,
      }}
    >
      {children}
    </button>
  ),
);
AccountToggle.displayName = 'AccountToggle';

function AccountMenu({
  user,
  onLogout,
  fullWidth = false,
}: {
  user: AuthUser;
  onLogout: () => void;
  fullWidth?: boolean;
}) {
  const firstName = user.name.trim().split(/\s+/)[0];

  return (
    <Dropdown align="end" className={fullWidth ? 'w-100' : ''}>
      <Dropdown.Toggle as={AccountToggle} fullWidth={fullWidth}>
        <span className="d-inline-flex align-items-center gap-2">
          <UserAvatar name={user.name} avatarUrl={user.avatarUrl} size={28} />
          <span>{firstName}</span>
        </span>
        <span style={{ color: 'var(--splitty-muted)', fontSize: '1rem', lineHeight: 1 }}>▾</span>
      </Dropdown.Toggle>

      <Dropdown.Menu
        className="mt-2 py-1 px-0"
        style={{
          border: '1px solid var(--splitty-line)',
          borderRadius: 0,
          boxShadow: 'none',
          minWidth: '170px',
          backgroundColor: '#fff',
        }}
      >
        <Dropdown.Item
          as={Link}
          href="/account"
          className="small px-3 py-2"
          style={{ color: '#111a16', borderRadius: 0 }}
        >
          Konto
        </Dropdown.Item>
        <Dropdown.Item
          as="button"
          type="button"
          className="small px-3 py-2 w-100 text-start fw-medium"
          style={{ color: '#b42318', borderRadius: 0 }}
          onClick={onLogout}
        >
          Wyloguj się
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export function AppNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setMobileOpen(false);
  };

  return (
    <Navbar expand="lg" sticky="top" className="splitty-navbar py-3 mb-4">
      <Container>
        <div className="d-flex align-items-center justify-content-between w-100">
          <div className="d-none d-lg-flex align-items-center" style={{ flex: 1 }}>
            <Nav>
              <Nav.Link
                as={Link}
                href="/trips"
                active={pathname.startsWith('/trips')}
                className="splitty-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Wyjazdy
              </Nav.Link>
              <Nav.Link
                as={Link}
                href="/expenses"
                active={pathname.startsWith('/expenses')}
                className="splitty-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Wydatki
              </Nav.Link>
              <Nav.Link
                as={Link}
                href="/settlements"
                active={pathname.startsWith('/settlements')}
                className="splitty-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Rozliczenia
              </Nav.Link>
            </Nav>
          </div>

          <Navbar.Brand
            as={Link}
            href="/"
            className="text-dark d-flex align-items-center py-0 m-0 mx-lg-auto"
          >
            <SplittyLogo />
          </Navbar.Brand>

          <div className="d-flex align-items-center justify-content-end gap-2" style={{ flex: 1 }}>
            <div className="d-none d-lg-inline-flex">
              {isLoggedIn ? (
                <AccountMenu user={MOCK_USER} onLogout={handleLogout} />
              ) : (
                <button
                  type="button"
                  className="btn btn-link text-decoration-none p-0 fw-medium text-nowrap shadow-none"
                  style={{ color: 'var(--splitty-brand)', fontSize: '0.92rem' }}
                  onClick={handleLogin}
                >
                  Zaloguj się
                </button>
              )}
            </div>
            <Navbar.Toggle
              aria-controls="splitty-main-nav"
              aria-label="Przełącz nawigację"
              onClick={() => setMobileOpen((prev) => !prev)}
            />
          </div>
        </div>

        {mobileOpen && (
          <div id="splitty-main-nav" className="d-lg-none w-100 mt-3 pt-2 border-top">
            <Nav className="flex-column gap-1">
              <Nav.Link
                as={Link}
                href="/"
                className={`splitty-nav-link ${pathname === '/' ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Wyjazdy
              </Nav.Link>
              <Nav.Link
                as={Link}
                href="/expenses"
                className={`splitty-nav-link ${pathname === '/expenses' ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Wydatki
              </Nav.Link>
              <Nav.Link
                as={Link}
                href="/settlements"
                className={`splitty-nav-link ${pathname === '/settlements' ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Rozliczenia
              </Nav.Link>
            </Nav>
            <div className="mt-3">
              {isLoggedIn ? (
                <AccountMenu user={MOCK_USER} onLogout={handleLogout} fullWidth />
              ) : (
                <button
                  type="button"
                  className="btn btn-link text-decoration-none p-0 fw-medium w-100 text-start shadow-none"
                  style={{ color: 'var(--splitty-brand)' }}
                  onClick={handleLogin}
                >
                  Zaloguj się
                </button>
              )}
            </div>
          </div>
        )}
      </Container>
    </Navbar>
  );
}
