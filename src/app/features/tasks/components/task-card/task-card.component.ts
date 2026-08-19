import { Component, inject, Input } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { ITask } from '../../../../domain/tasks/interfaces/task.interface';
import { ModalControllerService } from '../../../../core/services/modal-controller/modal-controller.service';
import { TaskService } from '../../../../core/services/task/task.service';

@Component({
  selector: 'app-task-card',
  imports: [SlicePipe],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
  @Input({ required: true }) task!: ITask;

  private readonly _modalControllerService = inject(ModalControllerService);
  private readonly _taskService = inject(TaskService);

  openEditTaskModal() {
    const dialogRef = this._modalControllerService.openEditTaskModal({
      name: this.task.name,
      description: this.task.description,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this._taskService.updateTaskNameAndDescription(
          this.task.id,
          this.task.status,
          result,
        );
      }
    });
  }

  openTaskCommentsModal() {
    const dialogRef = this._modalControllerService.openTaskCommentsModal(
      this.task,
    );

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this._taskService.updatedTaskComments(
          this.task.id,
          this.task.status,
          this.task.comments,
        );
      }
    });
  }

  onDeleteTask() {
    this._taskService.deleteTask(this.task.id, this.task.status);
  }
}
