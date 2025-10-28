import { Component, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'task-item',
  styleUrl: 'task-item.css',
  shadow: true,
})
export class TaskItem {
  @Prop() taskTitle: string;
  @Prop() completed: boolean;

  @Event() deleteClicked: EventEmitter<void>;
  @Event() toggleClicked: EventEmitter<void>;

  render() {
    return (
      <div class={`item ${this.completed ? 'done' : ''}`}>
        <input
          type="checkbox"
          checked={this.completed}
          onChange={() => this.toggleClicked.emit()}
        />
        <span>{this.taskTitle}</span>
        <button class="delete" onClick={() => this.deleteClicked.emit()}>
          ✕
        </button>
      </div>
    );
  }
}
