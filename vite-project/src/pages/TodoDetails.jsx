import {useEffect, useState} from 'react';
import {useParams, Link} from 'react-router-dom';
import {getTodoById} from '../api/todoService';
const TodoDetails = () => {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    getTodoById(id)
      .then((data) => {
        setTodo(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [id]);
  if (loading) return <p>Loading details...</p>;
  if (!todo) return <p>Todo not found.</p>;
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
      <h2>Todo Detail View</h2>
      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Status:</strong> {todo.completed ? 'Completed' : 'Incomplete'}</p>
      <hr />
      <Link to="/">Back to List</Link>
    </div>
  );
};
export default TodoDetails;