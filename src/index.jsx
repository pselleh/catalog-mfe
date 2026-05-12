import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.scss';

function App() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>Ulmo Tutor 21+ Catalog Frontend</h1>
      <p>Frontend build is working.</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />);
