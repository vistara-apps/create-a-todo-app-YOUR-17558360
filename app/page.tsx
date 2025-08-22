"use client";

import { useMiniKit } from "@coinbase/onchainkit/minikit";
import { useEffect, useState } from "react";
import { AddTodo } from "./components/AddTodo";
import { TodoItem } from "./components/TodoItem";
import { TodoStats } from "./components/TodoStats";
import { TodoFilters } from "./components/TodoFilters";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export default function TodoApp() {
  const { setFrameReady, isFrameReady } = useMiniKit();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [sort, setSort] = useState<'recent' | 'priority' | 'alphabetical'>('recent');

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos).map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
      setTodos(parsedTodos);
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string, priority: 'low' | 'medium' | 'high') => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      createdAt: new Date(),
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  // Filter todos
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active': return !todo.completed;
      case 'completed': return todo.completed;
      default: return true;
    }
  });

  // Sort todos
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    switch (sort) {
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1; // Active todos first
        }
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'alphabetical':
        return a.text.localeCompare(b.text);
      default: // recent
        return b.createdAt.getTime() - a.createdAt.getTime();
    }
  });

  const hasCompleted = todos.some(todo => todo.completed);

  return (
    <div className="min-h-screen bg-bg p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center animate-fade-in">
          <h1 className="text-3xl font-bold text-text mb-2">
            Todo App
          </h1>
          <p className="text-muted">
            Stay organized and get things done
          </p>
        </div>

        {/* Add Todo */}
        <AddTodo onAdd={addTodo} />

        {/* Stats and Filters */}
        <div className="grid md:grid-cols-2 gap-6">
          <TodoStats todos={todos} />
          <TodoFilters 
            currentFilter={filter}
            onFilterChange={setFilter}
            currentSort={sort}
            onSortChange={setSort}
            onClearCompleted={clearCompleted}
            hasCompleted={hasCompleted}
          />
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {sortedTodos.length === 0 ? (
            <div className="card text-center py-12 animate-fade-in">
              <div className="text-muted mb-4">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-text mb-2">
                {filter === 'completed' ? 'No completed todos yet' : 
                 filter === 'active' ? 'No active todos' : 
                 'No todos yet'}
              </h3>
              <p className="text-muted">
                {filter === 'all' && "Add your first todo to get started!"}
                {filter === 'active' && "All caught up! Add new todos or check completed ones."}
                {filter === 'completed' && "Complete some todos to see them here."}
              </p>
            </div>
          ) : (
            sortedTodos.map((todo, index) => (
              <div key={todo.id} style={{ animationDelay: `${index * 50}ms` }}>
                <TodoItem 
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted animate-fade-in">
          Built with MiniKit • Data saved locally
        </div>
      </div>
    </div>
  );
}
