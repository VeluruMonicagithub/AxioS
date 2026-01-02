import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTodos } from '../api/todoService';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTodos()
      .then((data) => {
        // Ensuring data is an array before slicing
        setTodos(Array.isArray(data) ? data.slice(0, 20) : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch todos:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading todos...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>All Todos</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo.id} 
            style={{ 
              marginBottom: '15px', 
              padding: '10px', 
              borderBottom: '1px solid #eee' 
            }}
          >
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
              {todo.title}
            </div>
            
            {/* Alternative to Emojis: Color-coded text based on status */}
            <span style={{ 
              color: todo.completed ? '#2e7d32' : '#d32f2f', 
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>
              Status: {todo.completed ? 'COMPLETED' : 'PENDING'}
            </span>

            <div style={{ marginTop: '5px' }}>
              <Link 
                to={`/todo/${todo.id}`} 
                style={{ color: '#007bff', textDecoration: 'none' }}
              >
                View Details →
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;