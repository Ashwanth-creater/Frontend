import React, { useState } from 'react';
// import './Dashboard.css';

const Dashboard = () => {
  const [userType, setUserType] = useState('admin'); // 'admin' or 'customer'
  const [activeTab, setActiveTab] = useState('overview');

  // Admin options
  const adminOptions = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'customers', label: '👥 Customers' },
    { id: 'accounts', label: '💳 Accounts' },
    { id: 'transactions', label: '💸 Transactions' },
    { id: 'reports', label: '📈 Reports' },
    { id: 'settings', label: '⚙️ Settings' }
  ];

  // Customer options
  const customerOptions = [
    { id: 'overview', label: '📊 Dashboard' },
    { id: 'accounts', label: '💳 My Accounts' },
    { id: 'transfer', label: '📤 Transfer Money' },
    { id: 'bills', label: '💸 Pay Bills' },
    { id: 'statements', label: '📄 Statements' },
    { id: 'profile', label: '👤 My Profile' }
  ];

  // Content based on selected tab
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="content-box">
            <h3>{userType === 'admin' ? 'Admin Overview' : 'My Dashboard'}</h3>
            <p>Welcome to your {userType} dashboard!</p>
            <div className="stats">
              <div className="stat">
                <span>Total {userType === 'admin' ? 'Customers' : 'Balance'}</span>
                <h2>{userType === 'admin' ? '1,254' : '$15,250'}</h2>
              </div>
              <div className="stat">
                <span>{userType === 'admin' ? 'Active Accounts' : 'Recent Transactions'}</span>
                <h2>{userType === 'admin' ? '3,842' : '24'}</h2>
              </div>
            </div>
          </div>
        );
      
      case 'customers':
        return (
          <div className="content-box">
            <h3>Customer Management</h3>
            <p>Manage all bank customers here.</p>
          </div>
        );
      
      case 'transfer':
        return (
          <div className="content-box">
            <h3>Transfer Money</h3>
            <p>Send money to other accounts.</p>
          </div>
        );
      
      default:
        return (
          <div className="content-box">
            <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
            <p>This is the {activeTab} section.</p>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="header">
        <h1>🏦 Bank Dashboard</h1>
        
        {/* Role Switch Buttons */}
        <div className="role-switch">
          <button 
            className={`role-btn ${userType === 'admin' ? 'active' : ''}`}
            onClick={() => setUserType('admin')}
          >
            👑 Admin
          </button>
          <button 
            className={`role-btn ${userType === 'customer' ? 'active' : ''}`}
            onClick={() => setUserType('customer')}
          >
            👤 Customer
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-content">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="user-info">
            <div className="avatar">
              {userType === 'admin' ? 'A' : 'C'}
            </div>
            <h3>{userType === 'admin' ? 'Admin User' : 'Customer User'}</h3>
            <span className="role-badge">{userType}</span>
          </div>

          <nav className="nav-menu">
            <h4>{userType === 'admin' ? 'Admin Options' : 'Customer Options'}</h4>
            {(userType === 'admin' ? adminOptions : customerOptions).map((option) => (
              <button
                key={option.id}
                className={`nav-btn ${activeTab === option.id ? 'active' : ''}`}
                onClick={() => setActiveTab(option.id)}
              >
                {option.label}
              </button>
            ))}
          </nav>

          <button className="logout-btn" onClick={() => alert('Logged out!')}>
            🚪 Logout
          </button>
        </aside>

        {/* Content Area */}
        <main className="content-area">
          <div className="welcome-banner">
            <h2>Welcome, {userType === 'admin' ? 'Administrator' : 'Customer'}!</h2>
            <p>You are viewing the {userType} dashboard.</p>
          </div>

          {renderContent()}

          <div className="quick-info">
            <div className="info-card">
              <span>Current Role</span>
              <h3>{userType.toUpperCase()}</h3>
            </div>
            <div className="info-card">
              <span>Active Section</span>
              <h3>{activeTab.toUpperCase()}</h3>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;