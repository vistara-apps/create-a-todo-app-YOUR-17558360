"use client";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

interface TodoStatsProps {
  todos: Todo[];
}

export function TodoStats({ todos }: TodoStatsProps) {
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const remaining = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const priorityStats = {
    high: todos.filter(todo => !todo.completed && todo.priority === 'high').length,
    medium: todos.filter(todo => !todo.completed && todo.priority === 'medium').length,
    low: todos.filter(todo => !todo.completed && todo.priority === 'low').length,
  };

  return (
    <div className="card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text">Overview</h2>
        <div className="text-sm text-muted">
          {completionRate}% complete
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-accent">{remaining}</div>
          <div className="text-sm text-muted">Remaining</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-success">{completed}</div>
          <div className="text-sm text-muted">Completed</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="w-full bg-surface rounded-full h-2 border border-white/10">
          <div 
            className="bg-gradient-to-r from-accent to-success h-2 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* Priority breakdown */}
      {remaining > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-medium text-text mb-2">Pending by Priority</div>
          {priorityStats.high > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-danger" />
                <span className="text-danger">High</span>
              </div>
              <span className="text-muted">{priorityStats.high}</span>
            </div>
          )}
          {priorityStats.medium > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-warning" />
                <span className="text-warning">Medium</span>
              </div>
              <span className="text-muted">{priorityStats.medium}</span>
            </div>
          )}
          {priorityStats.low > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-muted" />
                <span className="text-muted">Low</span>
              </div>
              <span className="text-muted">{priorityStats.low}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
