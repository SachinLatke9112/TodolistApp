import React from 'react';

export const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-3 mt-auto">
      <div className="container text-center">
        <h6 className="mb-2">📝 Todo Manager</h6>
        <p className="mb-1">
          Organize your tasks and boost your productivity.
        </p>
        <small>
          Copyright &copy; {new Date().getFullYear()} MyTodosList.com | All Rights Reserved
        </small>
      </div>
    </footer>
  );
};