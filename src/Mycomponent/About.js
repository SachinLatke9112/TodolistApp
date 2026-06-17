import React from 'react';

export const About = () => {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0">
        <div
          className="card-header text-center text-white"
          style={{
            background: "linear-gradient(135deg, #0d6efd, #6610f2)"
          }}
        >
          <h2>ℹ️ About Todo App</h2>
        </div>

        <div className="card-body p-4">
          <h4 className="mb-3">Welcome to Todo Manager</h4>

          <p className="lead">
            This application helps you organize your daily tasks efficiently.
          </p>

          <p>
            With this Todo App, you can:
          </p>

          <ul className="list-group mb-4">
            <li className="list-group-item">✅ Add new tasks</li>
            <li className="list-group-item">📝 Manage your daily activities</li>
            <li className="list-group-item">🗑 Delete completed tasks</li>
            <li className="list-group-item">📱 Use the application on any device</li>
          </ul>

          <div className="alert alert-info">
            <strong>Version:</strong> 1.0.0 <br />
            <strong>Built With:</strong> React.js & Bootstrap
          </div>

          <p className="text-muted text-center mt-3">
            Stay organized. Stay productive. 🚀
          </p>
        </div>
      </div>
    </div>
  );
};