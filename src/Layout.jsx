import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import './App.css';

function Layout() {
  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' }}>
        <h1>🍳 Recipe Box</h1>
        <nav>
          <Link to="/">Home / List</Link>
          <Link to="/recipe/new">Add Recipe</Link>
        </nav>
      </header>
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;