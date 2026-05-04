import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // 1. Fetch Tasks (Read)
 

  useEffect(() => {
     const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks');
      const data = await response.json();
      if (data.success) setTasks(data.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };
    fetchTasks();
  }, []);

  // 2. Add Task (Create)
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title || !description) return;

    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
      });
      const data = await response.json();
      
      if (data.success) {
        setTasks([data.data, ...tasks]); 
        setTitle('');
        setDescription('');
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // 3. Delete Task (Delete) 
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      
      if (data.success) {
        setTasks(tasks.filter(task => task._id !== id));
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // 4. Update Status (Update) 
  const handleStatusToggle = async (id, currentStatus) => {
    const statusCycle = {
      'pending': 'in-progress',
      'in-progress': 'completed',
      'completed': 'pending'
    };
    const nextStatus = statusCycle[currentStatus];

    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await response.json();

      if (data.success) {
        setTasks(tasks.map(task => task._id === id ? data.data : task));
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] p-10 font-sans tracking-wide">
      <div className="max-w-3xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light mb-2 uppercase tracking-[0.2em]">Premium Tasker</h1>
          <h2 className="text-2xl font-light mb-2 uppercase tracking-[0.2em]">Noha Khalil</h2>
          <p className="text-gray-500 text-sm uppercase tracking-wider">Manage your work elegantly</p>
        </div>

        <form onSubmit={handleAddTask} className="mb-10 bg-[#121212] p-6 rounded border border-gray-800 focus-within:border-gray-500 transition-colors duration-500">
          <div className="flex flex-col gap-4">
            <input 
              type="text" 
              placeholder="Task Title..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-transparent border-b border-gray-700 p-2 text-white focus:outline-none focus:border-gray-400 transition-colors"
              required
            />
            <input 
              type="text" 
              placeholder="Task Description..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-transparent border-b border-gray-700 p-2 text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
              required
            />
            <button 
              type="submit"
              className="mt-4 border border-gray-600 text-gray-300 py-2 uppercase tracking-widest text-xs hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              Add Task
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-600 italic">No tasks found. Start adding some!</p>
          ) : (
            tasks.map((task) => (
              <div 
                key={task._id} 
                className="group bg-[#121212] p-6 rounded border border-gray-800 flex justify-between items-center hover:border-gray-600 transition-colors duration-300"
              >
                <div className="flex-1 pr-4">
                  <h3 className={`text-xl font-medium mb-1 tracking-wide ${task.status === 'completed' ? 'text-gray-500 line-through' : 'text-white'}`}>
                    {task.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{task.description}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Clickable Status Badge */}
                  <button 
                    onClick={() => handleStatusToggle(task._id, task.status)}
                    className={`text-[10px] px-3 py-1 rounded-full uppercase tracking-widest cursor-pointer hover:opacity-80 transition-opacity ${
                      task.status === 'completed' ? 'bg-emerald-900/20 text-emerald-400 border border-emerald-800/30' : 
                      task.status === 'in-progress' ? 'bg-amber-900/20 text-amber-400 border border-amber-800/30' : 
                      'bg-gray-800/30 text-gray-400 border border-gray-700/30'
                    }`}
                  >
                    {task.status}
                  </button>

                  {/* Delete Button  */}
                  <button 
                    onClick={() => handleDelete(task._id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-500 transition-all duration-300 text-sm"
                    title="Delete Task"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default App