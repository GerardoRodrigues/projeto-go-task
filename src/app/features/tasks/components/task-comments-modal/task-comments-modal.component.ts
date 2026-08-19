import { Component, ElementRef, inject, ViewChild } from '@angular/core';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { ITask } from '../../../../domain/tasks/interfaces/task.interface';
import { ICommentTask } from '../../../../domain/tasks/interfaces/comment-task.interface';
import { generateUniqueIdWithTimestamp } from '../../../../shared/utils/generate-unique-id-with-timestamp';

@Component({
  selector: 'app-task-comments-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './task-comments-modal.component.html',
  styleUrl: './task-comments-modal.component.css',
})
export class TaskCommentsModalComponent {
  @ViewChild('commentInput') commentInputRef!: ElementRef<HTMLElement>;

  readonly _task: ITask = inject(DIALOG_DATA);
  readonly _dialogRef: DialogRef<boolean> = inject(DialogRef);

  commentControl = new FormControl('', [
    Validators.required,
    Validators.minLength(5),
  ]);
  taskCommentsChanged = false;

  onAddComment() {
    const comment: ICommentTask = {
      id: generateUniqueIdWithTimestamp(),
      description: this.commentControl.value!,
    };

    this._task.comments.unshift(comment);
    this.commentControl.reset();
    this.taskCommentsChanged = true;
    this.commentInputRef.nativeElement.focus();
  }

  onRemoveComment(commentId: string) {
    this._task.comments = this._task.comments.filter(
      (comment) => comment.id !== commentId,
    );

    this.taskCommentsChanged = true;
  }

  onCloseModal() {
    this._dialogRef.close(this.taskCommentsChanged);
  }
}
