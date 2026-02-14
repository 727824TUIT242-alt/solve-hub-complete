import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProblemCard from '../components/ProblemCard';
import api from '../services/api';

const Dashboard = () => {
  const { user, isSeeker, isProvider } = useAuth();
  const navigate = useNavigate();
  const [problems, setProblems] = useState([]);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPostForm, setShowPostForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    deadline: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      if (isSeeker) {
        const response = await api.get('/problems/my-problems');
        setProblems(response.data);
      } else if (isProvider) {
        const response = await api.get('/proposals/my-proposals');
        setProposals(response.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostProblem = async (e) => {
    e.preventDefault();
    try {
      await api.post('/problems', {
        ...formData,
        budget: formData.budget ? parseFloat(formData.budget) : null,
        deadline: formData.deadline || null,
      });
      setShowPostForm(false);
      setFormData({
        title: '',
        description: '',
        category: '',
        budget: '',
        deadline: '',
      });
      fetchDashboardData();
      alert('Problem posted successfully!');
    } catch (error) {
      alert('Failed to post problem');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, <span className="gradient-text">{user.name}</span>
          </h1>
          <p className="text-white/60">
            {isSeeker ? 'Manage your problems and view proposals' : 'Track your submitted proposals'}
          </p>
        </div>

        {/* Seeker Dashboard */}
        {isSeeker && (
          <>
            <div className="mb-8">
              <button
                onClick={() => setShowPostForm(!showPostForm)}
                className="btn-primary"
              >
                {showPostForm ? 'Cancel' : '+ Post New Problem'}
              </button>
            </div>

            {showPostForm && (
              <div className="card glow-effect mb-8">
                <h2 className="text-2xl font-bold text-white mb-6">Post a Problem</h2>
                <form onSubmit={handlePostProblem} className="space-y-6">
                  <div>
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="input-field"
                      placeholder="What problem needs solving?"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-semibold mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="input-field h-32 resize-none"
                      placeholder="Describe your problem in detail..."
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Category
                      </label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="input-field"
                        placeholder="e.g., Tech, Design"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Budget ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="input-field"
                        placeholder="Optional"
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-semibold mb-2">
                        Deadline
                      </label>
                      <input
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary">
                    Post Problem
                  </button>
                </form>
              </div>
            )}

            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Your Problems</h2>
              {problems.length === 0 ? (
                <div className="card text-center py-12">
                  <p className="text-white/60">You haven't posted any problems yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {problems.map((problem) => (
                    <ProblemCard key={problem.id} problem={problem} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Provider Dashboard */}
        {isProvider && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Your Proposals</h2>
            {proposals.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-white/60 mb-4">You haven't submitted any proposals yet.</p>
                <Link to="/" className="btn-primary inline-block">
                  Browse Problems
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {proposals.map((proposal) => (
                  <div key={proposal.id} className="card">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <Link
                          to={`/problems/${proposal.problem.id}`}
                          className="text-xl font-bold text-white hover:gradient-text transition-all mb-2 block"
                        >
                          {proposal.problem.title}
                        </Link>
                        <p className="text-white/70 mb-4 line-clamp-2">
                          {proposal.message}
                        </p>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-green-400 font-semibold">
                            ${proposal.estimatedCost.toLocaleString()}
                          </span>
                          <span className="text-white/60">{proposal.timeline}</span>
                          <span className="text-white/60">
                            {new Date(proposal.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        proposal.problem.status === 'OPEN'
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                          : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                      }`}>
                        {proposal.problem.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
