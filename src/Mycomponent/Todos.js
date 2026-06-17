import React from 'react';
import { TodoItem } from '../Mycomponent/TodoItem';

export const Todos = (props) => {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0">
        <div
          className="card-header text-white"
          style={{
            background: "linear-gradient(135deg, #0d6efd, #6610f2)"
          }}
        >
          <h3 className="mb-0 text-center">📋 My Todo List</h3>
        </div>

        <div className="card-body">
          {props.todos.length === 0 ? (
            <div className="text-center py-5">
              <h4>📝 No Todos Available</h4>
              <p className="text-muted">
                Add your first task and stay productive!
              </p>
            </div>
          ) : (
            props.todos.map((todo) => (
              <TodoItem
                key={todo.sno}
                todo={todo}
                onDelete={props.onDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};