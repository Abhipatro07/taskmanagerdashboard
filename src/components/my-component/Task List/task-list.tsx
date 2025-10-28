import { Component, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'task-list',
  styleUrl: 'task-list.css',
  shadow: true,
})
export class TaskList {
  // ✅ Receive tasks array from parent
  @Prop() tasks: { id: number; title: string; completed: boolean }[] = [];

  // ✅ Custom events to send actions back to parent
  @Event() deleteTask: EventEmitter<number>;
  @Event() toggleTask: EventEmitter<number>;

  // 🗑️ Emit delete event
  handleDelete(id: number) {
    this.deleteTask.emit(id);
  }

  // 🔁 Emit toggle (complete/incomplete) event
  handleToggle(id: number) {
    this.toggleTask.emit(id);
  }

  render() {
    // 🧩 Defensive check to make sure tasks is always an array
    const taskArray = Array.isArray(this.tasks) ? this.tasks : [];

    if (taskArray.length === 0) {
      return <p class="empty">No tasks yet. Add one!</p>;
    }

    // 🧱 Render each task as a <task-item> component
    return (
      <div class="list">
        {taskArray.map(task => (
          <task-item
            taskTitle={task.title}
            completed={task.completed}
            onDeleteClicked={() => this.handleDelete(task.id)}
            onToggleClicked={() => this.handleToggle(task.id)}
          ></task-item>
        ))}
      </div>
    );
  }
}
