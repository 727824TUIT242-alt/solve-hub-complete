import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProposalModal from '../components/ProposalModal';
import api from '../services/api';

const ProblemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isProvider, isSeeker } = useAuth();
  const [problem, setProblem] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProblemDetails();
  }, [id]);

  const fetchProblemDetails = async () => {
    try {
      const [problemRes, proposalsRes] = await Promise.all([
        api.get(`/problems/${id}`),
        api.get(`/proposals/problem/${id}`),
      ]);
      setProblem(problemRes.data);
      setProposals(proposalsRes.data);
    } catch (error) {
      console.error('Error fetching problem:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitProposal = async (proposalData) => {
    try {
      await api.post('/proposals', proposalData);
      setShowModal(false);
      fetchProblemDetails();
      alert('Proposal submitted successfully!');
    } catch (error) {
      alert('Failed to submit proposal');
    }
  };

  const handleCloseProblem = async () => {
    if (!window.confirm('Are you sure you want to close this problem?')) return;

    try {
      await api.put(`/problems/${id}/close`);
      fetchProblemDetails();
      alert('Problem closed successfully!');
    } catch (error) {
      alert('Failed to close problem');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Problem not found</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const isOwner = user && problem.createdBy.id === user.userId;

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Problem Header */}
        <div className="card glow-effect mb-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center space-x-3">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                problem.status === 'OPEN'
                  ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                  : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
              }`}>
                {problem.status}
              </span>
              <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
                {problem.category}
              </span>
            </div>
            {isOwner && problem.status === 'OPEN' && (
              <button onClick={handleCloseProblem} className="btn-secondary">
                Close Problem
              </button>
            )}
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">{problem.title}</h1>
          
          <p className="text-white/80 text-lg mb-6 whitespace-pre-wrap">
            {problem.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-white/10">
            {problem.budget && (
              <div>
                <p className="text-white/60 text-sm mb-1">Budget</p>
                <p className="text-green-400 font-bold text-xl">
                  ${problem.budget.toLocaleString()}
                </p>
              </div>
            )}
            {problem.deadline && (
              <div>
                <p className="text-white/60 text-sm mb-1">Deadline</p>
                <p className="text-white font-semibold">
                  {new Date(problem.deadline).toLocaleDateString()}
                </p>
              </div>
            )}
            <div>
              <p className="text-white/60 text-sm mb-1">Posted by</p>
              <p className="text-white font-semibold">{problem.createdBy.name}</p>
            </div>
          </div>
        </div>

        {/* Proposals Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">
              Proposals ({proposals.length})
            </h2>
            {isProvider && problem.status === 'OPEN' && !isOwner && (
              <button onClick={() => setShowModal(true)} className="btn-primary">
                Submit Proposal
              </button>
            )}
          </div>

          {proposals.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-white/60">No proposals yet. Be the first to submit one!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {proposals.map((proposal) => (
                <div key={proposal.id} className="card">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-white font-semibold text-lg">
                        {proposal.provider.name}
                      </p>
                      <p className="text-white/60 text-sm">
                        {new Date(proposal.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-green-400 font-bold text-xl">
                        ${proposal.estimatedCost.toLocaleString()}
                      </p>
                      <p className="text-white/60 text-sm">{proposal.timeline}</p>
                    </div>
                  </div>
                  <p className="text-white/80 whitespace-pre-wrap">{proposal.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProposalModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmitProposal}
        problemId={parseInt(id)}
      />
    </div>
  );
};

export default ProblemDetails;
