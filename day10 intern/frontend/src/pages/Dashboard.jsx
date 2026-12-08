import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    
    // Form State
    const [formData, setFormData] = useState({
        title: '', description: '', priority: 'Medium', status: 'Pending', dueDate: ''
    });
    const [file, setFile] = useState(null);

    // AI Summary State
    const [summary, setSummary] = useState({});
    const [generating, setGenerating] = useState(false);

    // Fetch Tasks
    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (error) {
            console.error("Error fetching tasks", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Create Task
    const handleCreateTask = async (e) => {
        e.preventDefault();
        
        // We MUST use FormData to send files to the backend
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('priority', formData.priority);
        data.append('status', formData.status);
        data.append('dueDate', formData.dueDate);
        
        // 'attachment' must match the multer upload.single('attachment') in backend
        if (file) data.append('attachment', file); 

        try {
            await api.post('/tasks', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setShowForm(false);
            setFormData({ title: '', description: '', priority: 'Medium', status: 'Pending', dueDate: '' });
            setFile(null); // Reset file
            fetchTasks(); // Refresh list
        } catch (error) {
            alert(error.response?.data?.message || "Failed to create task");
        }
    };

    // Update Task Status
    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.put(`/tasks/${id}`, { status: newStatus });
            fetchTasks(); 
        } catch (error) {
            alert("Failed to update status");
        }
    };

    // Generate AI Summary
    const handleGenerateSummary = async (taskId, description) => {
        setGenerating(true);
        try {
            const res = await api.post('/ai/summary', { description });
            setSummary(prev => ({ ...prev, [taskId]: res.data.summary }));
        } catch (error) {
            alert(error.response?.data?.message || "Failed to generate summary. Check if API key is working.");
        } finally {
            setGenerating(false);
        }
    };

    // Calculate Stats
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const completed = tasks.filter(t => t.status === 'Completed').length;

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-5xl mx-auto">
                
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">PulseWorks Dashboard</h1>
                        <p className="text-gray-600">Welcome back, {user.name} ({user.role})</p>
                    </div>
                    <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Logout</button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-4 rounded shadow border-t-4 border-blue-500">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Total Tasks</h3>
                        <p className="text-3xl font-bold">{tasks.length}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-500">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Pending</h3>
                        <p className="text-3xl font-bold">{pending}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-t-4 border-orange-500">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">In Progress</h3>
                        <p className="text-3xl font-bold">{inProgress}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-t-4 border-green-500">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Completed</h3>
                        <p className="text-3xl font-bold">{completed}</p>
                    </div>
                </div>

                {/* Task List Area */}
                <div className="bg-white rounded shadow p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">Workspace Tasks</h2>
                        <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            {showForm ? 'Cancel' : '+ Create Task'}
                        </button>
                    </div>

                    {/* Create Form */}
                    {showForm && (
                        <form onSubmit={handleCreateTask} className="mb-6 p-4 border rounded bg-gray-50 space-y-4">
                            <input type="text" placeholder="Task Title" required className="w-full p-2 border rounded"
                                value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                            <textarea placeholder="Description" required className="w-full p-2 border rounded"
                                value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
                            
                            <div className="flex flex-wrap gap-4 items-center">
                                <select className="p-2 border rounded" value={formData.priority} onChange={(e) => setFormData({...formData, priority: e.target.value})}>
                                    <option value="Low">Low Priority</option>
                                    <option value="Medium">Medium Priority</option>
                                    <option value="High">High Priority</option>
                                </select>
                                
                                <input type="date" required className="p-2 border rounded" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} />
                                
                                {/* File Input for Cloudinary */}
                                <input type="file" onChange={(e) => setFile(e.target.files[0])} className="p-2 border rounded bg-white text-sm" />
                                
                                <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Save Task</button>
                            </div>
                        </form>
                    )}

                    {/* Task List */}
                    {tasks.length === 0 ? <p className="text-gray-500">No tasks found. Create one!</p> : (
                        <div className="space-y-4">
                            {tasks.map(task => (
                                <div key={task._id} className="border p-4 rounded shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg">{task.title}</h3>
                                            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                                            <div className="text-xs text-gray-500 mt-2 space-x-4">
                                                <span>Priority: <strong>{task.priority}</strong></span>
                                                <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                                            </div>
                                            
                                            {/* Attachment Link */}
                                            {task.attachmentUrl && (
                                                <a href={task.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 text-sm mt-2 block hover:underline font-semibold">
                                                    📎 View Attachment
                                                </a>
                                            )}

                                            {/* AI Summary Button & Display */}
                                            <div className="mt-3">
                                                <button 
                                                    onClick={() => handleGenerateSummary(task._id, task.description)}
                                                    disabled={generating}
                                                    className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded font-semibold hover:bg-purple-200 transition-colors"
                                                >
                                                    {generating ? 'Generating...' : '✨ Generate AI Summary'}
                                                </button>

                                                {summary[task._id] && (
                                                    <p className="mt-2 text-sm text-purple-800 bg-purple-50 p-3 rounded border border-purple-200">
                                                        <strong>AI Summary:</strong> {summary[task._id]}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Status Dropdown */}
                                        <div className="flex flex-col items-end">
                                            <select 
                                                value={task.status} 
                                                onChange={(e) => handleStatusChange(task._id, e.target.value)}
                                                className={`p-2 border rounded text-sm font-bold ${
                                                    task.status === 'Completed' ? 'bg-green-100 text-green-700 border-green-300' : 
                                                    task.status === 'In Progress' ? 'bg-orange-100 text-orange-700 border-orange-300' : 
                                                    'bg-yellow-100 text-yellow-700 border-yellow-300'
                                                }`}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Completed">Completed</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}