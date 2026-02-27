import { recommendations } from '../data/neovationData';
import { Card } from '../components/shared/Card';
import { getPriorityColor, getEffortBadge } from '../utils/formatters';
import {
  Lightbulb, Target, Clock, Calendar, TrendingUp,
  DollarSign, Zap, ArrowRight,
} from 'lucide-react';

const priorityLabels: Record<string, string> = {
  immediate: 'Immediate Action',
  'short-term': 'Short-Term (1-3 months)',
  'medium-term': 'Medium-Term (3-6 months)',
  'long-term': 'Long-Term (6-12 months)',
};

const priorityIcons: Record<string, React.ReactNode> = {
  immediate: <Zap size={16} />,
  'short-term': <Clock size={16} />,
  'medium-term': <Calendar size={16} />,
  'long-term': <Target size={16} />,
};

export function Recommendations() {
  const priorities = ['immediate', 'short-term', 'medium-term', 'long-term'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Action Items & Recommendations</h2>
          <p className="text-sm text-gray-500">Strategic recommendations by priority</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {priorities.map((p) => {
          const count = recommendations.filter(r => r.priority === p).length;
          return (
            <div key={p} className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`p-1.5 rounded-lg ${getPriorityColor(p)}`}>{priorityIcons[p]}</span>
                <p className="text-xs text-gray-500">{priorityLabels[p]}</p>
              </div>
              <p className="text-2xl font-bold text-white">{count}</p>
              <p className="text-xs text-gray-500">recommendation{count !== 1 ? 's' : ''}</p>
            </div>
          );
        })}
      </div>

      {/* Impact Overview */}
      <Card title="Strategic Recommendations" subtitle="Prioritized actions for financial improvement">
        <div className="flex items-center gap-6 mb-6 pb-4 border-b border-[#2a3654]">
          <div className="flex items-center gap-2">
            <DollarSign size={16} className="text-emerald-400" />
            <span className="text-sm text-gray-300">Total Potential Savings:</span>
            <span className="text-sm font-bold text-emerald-400">$300K+ annually</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-400" />
            <span className="text-sm text-gray-300">Revenue Uplift Potential:</span>
            <span className="text-sm font-bold text-blue-400">$150K+ annually</span>
          </div>
        </div>

        <div className="space-y-4 text-xs text-gray-500">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" /> Immediate</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> Short-Term</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400" /> Medium-Term</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Long-Term</span>
          </div>
        </div>
      </Card>

      {/* Recommendation Cards by Priority */}
      {priorities.map((priority) => {
        const recs = recommendations.filter(r => r.priority === priority);
        if (recs.length === 0) return null;

        return (
          <div key={priority}>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
              {priorityIcons[priority]}
              {priorityLabels[priority]} ({recs.length})
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recs.map((rec) => (
                <div
                  key={rec.id}
                  className={`rounded-xl border p-5 bg-[#1a2235] ${
                    priority === 'immediate' ? 'border-red-500/30' :
                    priority === 'short-term' ? 'border-amber-500/30' :
                    priority === 'medium-term' ? 'border-blue-500/30' :
                    'border-purple-500/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${getPriorityColor(rec.priority)}`}>
                        {rec.priority}
                      </span>
                      <span className="text-xs text-gray-500">{rec.category}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${getEffortBadge(rec.effort)}`}>
                      {rec.effort} effort
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <Lightbulb size={14} className="text-amber-400" />
                    {rec.title}
                  </h4>
                  <p className="text-xs text-gray-400 mb-4 leading-relaxed">{rec.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2 bg-[#0a0e1a] rounded-lg p-3">
                      <ArrowRight size={12} className="text-blue-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] font-semibold uppercase text-gray-500 mb-0.5">Expected Impact</p>
                        <p className="text-xs text-gray-300">{rec.expectedImpact}</p>
                      </div>
                    </div>
                    {rec.potentialSavings && (
                      <div className="flex items-start gap-2 bg-emerald-500/5 rounded-lg p-3">
                        <DollarSign size={12} className="text-emerald-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[10px] font-semibold uppercase text-gray-500 mb-0.5">Potential Savings</p>
                          <p className="text-xs text-emerald-400">{rec.potentialSavings}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
