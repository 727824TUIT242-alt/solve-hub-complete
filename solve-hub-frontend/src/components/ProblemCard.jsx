import { Link } from 'react-router-dom';

const ProblemCard = ({ problem }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Link to={`/problems/${problem.id}`}>
      <div className="card group cursor-pointer h-full">
        <div className="flex justify-between items-start mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            problem.status === 'OPEN' 
              ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
              : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
          }`}>
            {problem.status}
          </span>
          <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs border border-purple-500/30">
            {problem.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
          {problem.title}
        </h3>
        
        <p className="text-white/70 text-sm mb-4 line-clamp-2">
          {problem.description}
        </p>

        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            {problem.budget && (
              <span className="text-green-400 font-semibold">
                ${problem.budget.toLocaleString()}
              </span>
            )}
            {problem.deadline && (
              <span className="text-white/50">
                Due: {formatDate(problem.deadline)}
              </span>
            )}
          </div>
          <span className="text-white/50 text-xs">
            {formatDate(problem.createdAt)}
          </span>
        </div>

        {problem.proposals && problem.proposals.length > 0 && (
          <div className="mt-3 pt-3 border-t border-white/10">
            <span className="text-xs text-white/60">
              {problem.proposals.length} proposal{problem.proposals.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProblemCard;
