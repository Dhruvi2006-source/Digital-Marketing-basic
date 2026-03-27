import React, { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('projects'); // 'projects', 'experiences', 'services', or 'skills'

  const [formData, setFormData] = useState({
    title: '',
    problem: '',
    solution: '',
    description: '',
    technologies: '',
    liveLink: '',
    repoLink: ''
  });
  
  const [expFormData, setExpFormData] = useState({
    role: '',
    company: '',
    duration: '',
    description: ''
  });

  const [srvFormData, setSrvFormData] = useState({ title: '', features: '', order: 0 });
  const [skillFormData, setSkillFormData] = useState({ name: '', icon: '', category: 'Frontend' });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [services, setServices] = useState([]);
  const [skills, setskills] = useState([]);
  
  const [editingId, setEditingId] = useState(null);
  const [editingExpId, setEditingExpId] = useState(null);
  const [editingSrvId, setEditingSrvId] = useState(null);
  const [editingSkillId, setEditingSkillId] = useState(null);
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/portfolio`);
      if (data.success) {
        setProjects(data.data.projects);
        setExperiences(data.data.experiences); // fetch both simultaneously from the existing portfolio endpoint
        setServices(data.data.services || []);
        setskills(data.data.skills || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleChange = (e) => {
    if (activeTab === 'projects') {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    } else if (activeTab === 'experiences') {
      setExpFormData({ ...expFormData, [e.target.name]: e.target.value });
    } else if (activeTab === 'services') {
      setSrvFormData({ ...srvFormData, [e.target.name]: e.target.value });
    } else if (activeTab === 'skills') {
      setSkillFormData({ ...skillFormData, [e.target.name]: e.target.value });
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (!formData.title) {
      setMessage('Title is required!');
      setLoading(false);
      return;
    }

    if (!editingId && !image) {
      setMessage('Thumbnail is required for new projects!');
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('problem', formData.problem);
      data.append('solution', formData.solution);
      data.append('description', formData.description);
      data.append('technologies', formData.technologies);
      data.append('liveLink', formData.liveLink);
      data.append('repoLink', formData.repoLink);
      if (image) {
        data.append('image', image);
      }

      let response;
      if (editingId) {
        response = await axios.put(`${API_URL}/projects/${editingId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        response = await axios.post(`${API_URL}/projects`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      if (response.data.success) {
        setMessage(editingId ? 'Project updated successfully!' : 'Project added successfully!');
        resetForm();
        fetchProjects();
      }
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || 'Error occurred while saving project');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      problem: project.problem || '',
      solution: project.solution || '',
      description: project.description || '',
      technologies: project.technologies ? project.technologies.join(', ') : '',
      liveLink: project.liveLink || '',
      repoLink: project.repoLink || ''
    });
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    
    try {
      setLoading(true);
      const res = await axios.delete(`${API_URL}/projects/${id}`);
      if (res.data.success) {
         fetchProjects();
         if (editingId === id) resetForm();
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project.');
    } finally {
      setLoading(false);
    }
  };

  const handleExpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (!expFormData.role || !expFormData.company || !expFormData.duration || !expFormData.description) {
      setMessage('All experience fields are required!');
      setLoading(false);
      return;
    }

    try {
      let response;
      if (editingExpId) {
        response = await axios.put(`${API_URL}/experiences/${editingExpId}`, expFormData);
      } else {
        response = await axios.post(`${API_URL}/experiences`, expFormData);
      }

      if (response.data.success) {
        setMessage(editingExpId ? 'Experience updated successfully!' : 'Experience added successfully!');
        resetExpForm();
        fetchProjects(); // Fetches all portfolio data
      }
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || 'Error occurred while saving experience');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleExpEdit = (exp) => {
    setEditingExpId(exp._id);
    setExpFormData({
      role: exp.role,
      company: exp.company,
      duration: exp.duration,
      description: exp.description
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExpDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this experience?')) return;
    
    try {
      setLoading(true);
      const res = await axios.delete(`${API_URL}/experiences/${id}`);
      if (res.data.success) {
         fetchProjects(); // refresh list
         if (editingExpId === id) resetExpForm();
      }
    } catch (error) {
      console.error('Error deleting experience:', error);
      alert('Failed to delete experience.');
    } finally {
      setLoading(false);
    }
  };

  const handleSrvSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (!srvFormData.title) {
      setMessage('Service title is required!');
      setLoading(false);
      return;
    }

    try {
      let response;
      if (editingSrvId) {
        response = await axios.put(`${API_URL}/services/${editingSrvId}`, srvFormData);
      } else {
        response = await axios.post(`${API_URL}/services`, srvFormData);
      }

      if (response.data.success) {
        setMessage(editingSrvId ? 'Service updated successfully!' : 'Service added successfully!');
        resetSrvForm();
        fetchProjects(); // Fetches all portfolio data
      }
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || 'Error occurred while saving service');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleSrvEdit = (srv) => {
    setEditingSrvId(srv._id);
    setSrvFormData({ title: srv.title, features: srv.features ? srv.features.join('\n') : '', order: srv.order || 0 });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSrvDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      setLoading(true);
      const res = await axios.delete(`${API_URL}/services/${id}`);
      if (res.data.success) {
         fetchProjects(); // refresh list
         if (editingSrvId === id) resetSrvForm();
      }
    } catch (error) {
      console.error('Error deleting service:', error);
      alert('Failed to delete service.');
    } finally {
      setLoading(false);
    }
  };

  const handleskillsubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (!skillFormData.name || !skillFormData.category) {
      setMessage('Skill name and category are required!');
      setLoading(false);
      return;
    }

    try {
      let response;
      if (editingSkillId) {
        response = await axios.put(`${API_URL}/skills/${editingSkillId}`, skillFormData);
      } else {
        response = await axios.post(`${API_URL}/skills`, skillFormData);
      }

      if (response.data.success) {
        setMessage(editingSkillId ? 'Skill updated successfully!' : 'Skill added successfully!');
        resetSkillForm();
        fetchProjects(); // Fetches all portfolio data
      }
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || 'Error occurred while saving skill');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleSkillEdit = (skill) => {
    setEditingSkillId(skill._id);
    setSkillFormData({ name: skill.name, icon: skill.icon || '', category: skill.category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSkillDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;
    try {
      setLoading(true);
      const res = await axios.delete(`${API_URL}/skills/${id}`);
      if (res.data.success) {
         fetchProjects(); // refresh list
         if (editingSkillId === id) resetSkillForm();
      }
    } catch (error) {
      console.error('Error deleting skill:', error);
      alert('Failed to delete skill.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ title: '', problem: '', solution: '', description: '', technologies: '', liveLink: '', repoLink: '' });
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setMessage('');
  };

  const resetExpForm = () => {
    setEditingExpId(null);
    setExpFormData({ role: '', company: '', duration: '', description: '' });
    setMessage('');
  };

  const resetSrvForm = () => {
    setEditingSrvId(null);
    setSrvFormData({ title: '', features: '', order: 0 });
    setMessage('');
  };

  const resetSkillForm = () => {
    setEditingSkillId(null);
    setSkillFormData({ name: '', icon: '', category: 'Frontend' });
    setMessage('');
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white p-8">
      <div className="max-w-3xl mx-auto mb-8 flex justify-center space-x-4">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'projects' ? 'bg-orange-500 text-white' : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          Manage Projects
        </button>
        <button
          onClick={() => setActiveTab('experiences')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'experiences' ? 'bg-orange-500 text-white' : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          Manage Experiences
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'services' ? 'bg-orange-500 text-white' : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          Manage Services
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'skills' ? 'bg-orange-500 text-white' : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          Manage skills
        </button>
      </div>

      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 sm:p-10 border border-slate-200 dark:border-slate-700">
        <h1 className="text-3xl font-bold mb-8 text-center bg-linear-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
          {activeTab === 'projects' && 'Admin Dashboard - Projects'}
          {activeTab === 'experiences' && 'Admin Dashboard - Experiences'}
          {activeTab === 'services' && 'Admin Dashboard - Services'}
          {activeTab === 'skills' && 'Admin Dashboard - skills'}
        </h1>
        
        <form onSubmit={activeTab === 'projects' ? handleSubmit : activeTab === 'experiences' ? handleExpSubmit : activeTab === 'services' ? handleSrvSubmit : handleskillsubmit} className="space-y-6">
          {message && (
            <div className={`p-4 rounded-lg font-medium ${message.includes('success') ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'}`}>
              {message}
            </div>
          )}

          {activeTab === 'projects' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Project Title *</label>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Technologies</label>
                  <input 
                    type="text" 
                    name="technologies"
                    value={formData.technologies}
                    onChange={handleChange}
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Problem (Optional)</label>
                <textarea 
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  rows="3"
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Solution (Optional)</label>
                <textarea 
                  name="solution"
                  value={formData.solution}
                  onChange={handleChange}
                  rows="3"
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Description (Optional)</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Live Link</label>
                  <input 
                    type="url" 
                    name="liveLink"
                    value={formData.liveLink}
                    onChange={handleChange}
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Repository Link</label>
                  <input 
                    type="url" 
                    name="repoLink"
                    value={formData.repoLink}
                    onChange={handleChange}
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Project Thumbnail *</label>
                <input id="file-upload" name="image" type="file" onChange={handleImageChange} accept="image/*" ref={fileInputRef} required={!editingId} className="w-full" />
              </div>
            </>
          )}

          {activeTab === 'experiences' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Role / Position *</label>
                  <input 
                    type="text" 
                    name="role"
                    value={expFormData.role}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Company *</label>
                  <input 
                    type="text" 
                    name="company"
                    value={expFormData.company}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Duration *</label>
                <input 
                  type="text" 
                  name="duration"
                  value={expFormData.duration}
                  onChange={handleChange}
                  required
                  placeholder="e.g. June 2022 - Present"
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Description *</label>
                <textarea 
                  name="description"
                  value={expFormData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors resize-none"
                ></textarea>
              </div>
            </>
          )}

          {activeTab === 'services' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Service Title *</label>
                  <input 
                    type="text" 
                    name="title"
                    value={srvFormData.title}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                    placeholder="e.g. Web Development"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Order Position (Number)</label>
                  <input 
                    type="number" 
                    name="order"
                    value={srvFormData.order}
                    onChange={handleChange}
                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                    placeholder="e.g. 1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Features (One per line)</label>
                <textarea 
                  name="features"
                  value={srvFormData.features}
                  onChange={handleChange}
                  rows="4"
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors resize-none"
                  placeholder="e.g. Custom Website Development&#10;E-commerce Solutions"
                ></textarea>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Skill Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={skillFormData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  placeholder="e.g. React"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Category *</label>
                <select
                  name="category"
                  value={skillFormData.category}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors text-slate-800 dark:text-white"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Tools">Tools</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Icon Name</label>
                <input 
                  type="text" 
                  name="icon"
                  value={skillFormData.icon}
                  onChange={handleChange}
                  className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  placeholder="e.g. FaReact, SiMongodb"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Use matching react-icons names (from 'fa' or 'si').</p>
              </div>
            </div>
          )}

          <div className="pt-4">
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-linear-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Saving...' : (activeTab === 'projects' ? (editingId ? 'Update Project' : 'Add Project') : activeTab === 'experiences' ? (editingExpId ? 'Update Experience' : 'Add Experience') : activeTab === 'services' ? (editingSrvId ? 'Update Service' : 'Add Service') : (editingSkillId ? 'Update Skill' : 'Add Skill'))}
              </button>
              {(editingId || editingExpId || editingSrvId || editingSkillId) && (
                <button
                  type="button"
                  onClick={activeTab === 'projects' ? resetForm : activeTab === 'experiences' ? resetExpForm : activeTab === 'services' ? resetSrvForm : resetSkillForm}
                  className="flex-1 flex justify-center py-3 px-4 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm text-base font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none transition-all"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <a href="/" className="mt-4 block text-center text-sm text-slate-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors">
              &larr; Back to Portfolio
            </a>
          </div>
        </form>
      </div>

      {/* Bottom Listing Area */}
      <div className="max-w-5xl mx-auto mt-12 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 sm:p-10 border border-slate-200 dark:border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white border-b-2 border-orange-500 inline-block pb-2">
          {activeTab === 'projects' && 'Existing Projects'}
          {activeTab === 'experiences' && 'Existing Experiences'}
          {activeTab === 'services' && 'Existing Services'}
          {activeTab === 'skills' && 'Existing skills'}
        </h2>
        
        {activeTab === 'projects' && (
          projects.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No projects found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project._id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 flex flex-col bg-slate-50 dark:bg-slate-900/50">
                  <img src={project.imageUrl} alt={project.title} className="w-full h-32 object-cover rounded-md mb-4" />
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2 truncate">{project.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 flex-1">{project.description}</p>
                  
                  <div className="mt-auto flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={() => handleEdit(project)} className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white py-2 rounded transition-colors text-sm font-medium">Edit</button>
                    <button onClick={() => handleDelete(project._id)} className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400 py-2 rounded transition-colors text-sm font-medium">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === 'experiences' && (
          experiences.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No experiences found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experiences.map((exp) => (
                <div key={exp._id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 flex flex-col bg-slate-50 dark:bg-slate-900/50">
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-1">{exp.role}</h3>
                  <p className="text-md text-orange-600 dark:text-orange-400 font-medium mb-1">{exp.company}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{exp.duration}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 flex-1">{exp.description}</p>
                  
                  <div className="mt-auto flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={() => handleExpEdit(exp)} className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white py-2 rounded transition-colors text-sm font-medium">Edit</button>
                    <button onClick={() => handleExpDelete(exp._id)} className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400 py-2 rounded transition-colors text-sm font-medium">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === 'services' && (
          services.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No services found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {services.map((srv) => (
                <div key={srv._id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 flex flex-col bg-slate-50 dark:bg-slate-900/50 items-center text-center">
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-4 w-full wrap-break-word">{srv.title}</h3>
                  <div className="mt-auto w-full flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={() => handleSrvEdit(srv)} className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white py-2 rounded transition-colors text-sm font-medium">Edit</button>
                    <button onClick={() => handleSrvDelete(srv._id)} className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400 py-2 rounded transition-colors text-sm font-medium">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === 'skills' && (
          skills.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No skills found.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {skills.map((skill) => (
                <div key={skill._id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 flex flex-col bg-slate-50 dark:bg-slate-900/50 items-center text-center">
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-1 w-full truncate">{skill.name}</h3>
                  <p className="text-xs text-orange-600 dark:text-orange-400 font-medium mb-3 uppercase">{skill.category}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{skill.icon || 'No Icon'}</p>
                  <div className="mt-auto w-full flex gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={() => handleSkillEdit(skill)} className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white py-1.5 rounded transition-colors text-xs font-medium">Edit</button>
                    <button onClick={() => handleSkillDelete(skill._id)} className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400 py-1.5 rounded transition-colors text-xs font-medium">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
