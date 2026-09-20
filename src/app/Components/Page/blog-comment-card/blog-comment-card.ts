import { Component, EventEmitter, input, Output, signal } from '@angular/core';

import { BlogApi } from '../../../Apis/blog-api';

@Component({
  imports: [],
  selector: 'app-blog-comment-card',
  styleUrl: './blog-comment-card.css',
  templateUrl: './blog-comment-card.html',
})
export class BlogCommentCard {

  blogCommentItem = input<any>();

  comment = signal<any | null>(null);

  constructor(
    private blogApi: BlogApi
  ) {}

  ngOnInit() {

    const item = this.blogCommentItem();

    this.comment.set({
      ...item,
      replies: null,
      showReplies: false,
      replyLevel: item?.replyLevel ?? 0
    });

  }

  @Output()
  replyClicked = new EventEmitter<{
    senderName: string;
    commentId: number;
  }>();


  handleReplies() {

    const currentComment = this.comment();

    if (!currentComment) {
      return;
    }

    this.blogApi.getBlogCommentsUsingParentId(
      currentComment.blogCommentId,
      currentComment.blogId
    ).subscribe({

      next: (replies) => {

        const replyLevelLatest =
          currentComment.replyLevel == null
            ? 0
            : currentComment.replyLevel + 1;

        const updatedReplies = (replies ?? []).map(
          (reply: any) => ({
            ...reply,
            replyLevel: replyLevelLatest
          })
        );

        this.comment.set({
          ...currentComment,
          replies: updatedReplies,
          showReplies: true
        });

      },

      error: (error) => {
        console.error(error);
      }

    });

  }


  handleReply() {

    const currentComment = this.comment();

    if (!currentComment) {
      return;
    }

    this.replyClicked.emit({
      senderName: currentComment.senderName,
      commentId: currentComment.blogCommentId ?? 0
    });

  }

}