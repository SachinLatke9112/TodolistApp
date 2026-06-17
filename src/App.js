import './App.css';
import Header from "./Mycomponent/Header";
import { Todos } from "./Mycomponent/Todos";
import { Footer } from "./Mycomponent/Footer";
import { useState, useEffect } from 'react';
import { About } from "./Mycomponent/About";
import { AddTodo } from './Mycomponent/AddTodo';
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";


function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = [];
  } else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }
  const [todos, setTodos] = useState(initTodo);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => e !== todo));
  };

  const addTodo = (title, desc) => {
    let sno =
      todos.length === 0
        ? 1
        : todos[todos.length - 1].sno + 1;

    const myTodo = {
      sno,
      title,
      desc,
    };
    setTodos([...todos, myTodo]);
  };

  return (
    <>
      <Router>
        <Header title="My Todos List" searchbar={true} />
        <Routes>
          <Route path="/" element={
              <>
                <AddTodo addTodo={addTodo} />
                <Todos todos={todos} onDelete={onDelete} />
              </>
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </Router>
    </>
  );
}

export default App;