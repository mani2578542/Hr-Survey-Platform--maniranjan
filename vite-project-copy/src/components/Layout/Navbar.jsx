import React, { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { token, setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => { setToken(null); navigate("/login"); };

  const styles = {
    navbar: {
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
      boxSizing: 'border-box'
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logo: {
      width: '32px',
      height: '32px',
      backgroundColor: '#3b82f6',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '16px',
      fontWeight: 'bold'
    },
    brandText: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#1f2937',
      textDecoration: 'none',
      letterSpacing: '-0.025em'
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: '#6b7280',
      fontSize: '14px'
    },
    avatar: {
      width: '32px',
      height: '32px',
      backgroundColor: '#e5e7eb',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b7280',
      fontSize: '14px',
      fontWeight: '500'
    },
    logoutButton: {
      backgroundColor: '#f3f4f6',
      color: '#374151',
      border: '1px solid #d1d5db',
      padding: '8px 16px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    logoutButtonHover: {
      backgroundColor: '#e5e7eb',
      borderColor: '#9ca3af'
    },
    mobileMenuButton: {
      display: 'none',
      backgroundColor: 'transparent',
      border: 'none',
      padding: '8px',
      cursor: 'pointer',
      borderRadius: '4px'
    },
    // Mobile responsive styles
    '@media (max-width: 768px)': {
      navbar: {
        padding: '0 16px'
      },
      brandText: {
        fontSize: '18px'
      },
      userInfo: {
        display: 'none'
      }
    }
  };

  // Add responsive styles
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 768px) {
        .navbar-brand-text {
          font-size: 18px !important;
        }
        .navbar-user-info {
          display: none !important;
        }
        .navbar-container {
          padding: 0 16px !important;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <nav style={styles.navbar} className="navbar-container">
      <div style={styles.brand}>
        <div style={styles.logo}>
          ES
        </div>
        <span style={styles.brandText} className="navbar-brand-text">
          Employee Survey Platform
        </span>
      </div>

      {token && (
        <div style={styles.rightSection}>
          <div style={styles.userInfo} className="navbar-user-info">
            <div style={styles.avatar}>
              U
            </div>
            <span>Welcome back</span>
          </div>
          
          <button
            onClick={logout}
            style={styles.logoutButton}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#e5e7eb';
              e.target.style.borderColor = '#9ca3af';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#f3f4f6';
              e.target.style.borderColor = '#d1d5db';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16,17 21,12 16,7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}