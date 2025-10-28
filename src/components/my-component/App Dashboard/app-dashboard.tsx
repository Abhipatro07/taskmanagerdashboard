import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'app-dashboard',
  styleUrl: 'app-dashboard.css',
  shadow: true,
})
export class AppDashboard {
  @State() tasks: { id: number; title: string; completed: boolean }[] = [];
  @State() newTask: string = '';

  componentWillLoad() {
  const saved = localStorage.getItem('tasks');
  try {
    const parsed = saved ? JSON.parse(saved) : [];

    // ✅ Only keep valid tasks (with title and id)
    const validTasks = Array.isArray(parsed)
      ? parsed.filter(
          (t) => t && typeof t.id === 'number' && typeof t.title === 'string' && t.title.trim() !== ''
        )
      : [];

    this.tasks = validTasks;
  } catch {
    this.tasks = [];
  }
}


  componentDidRender() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  handleInput(e: any) {
    this.newTask = e.target.value;
  }

  addTask() {
    if (!this.newTask.trim()) return;
    const newItem = {
      id: Date.now(),
      title: this.newTask,
      completed: false,
    };
    this.tasks = [...this.tasks, newItem];
    this.newTask = '';
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  toggleTask(id: number) {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  }

  render() {
    return (
      <div class="dashboard">
        <h2>Task Manager Dashboard</h2>

        <div class="add-box">
          <input
            type="text"
            value={this.newTask}
            onInput={(e) => this.handleInput(e)}
            placeholder="Add a new task..."
          />
          <button onClick={() => this.addTask()}>Add</button>
        </div>

        <task-list
          tasks={this.tasks}
          onDeleteTask={(e) => this.deleteTask(e.detail)}
          onToggleTask={(e) => this.toggleTask(e.detail)}
        ></task-list>
      </div>
    );
  }
}
