import { useState } from 'react';
import type { Comment } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { useUserStore } from '@/stores/userStore';
import { formatRelativeTime } from '@/lib/formatters';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment: (authorId: string, content: string) => void;
}

export function CommentThread({ comments, onAddComment }: CommentThreadProps) {
  const [text, setText] = useState('');
  const { users, currentUserId } = useUserStore();
  const currentUser = users[currentUserId];

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddComment(currentUserId, trimmed);
    setText('');
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-[--color-text-primary]">
        Comments ({comments.length})
      </h3>

      {comments.map((comment) => {
        const author = users[comment.authorId];
        return (
          <div key={comment.id} className="flex gap-2.5">
            {author && (
              <Avatar name={author.name} color={author.color} size="sm" className="mt-0.5 shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xs font-medium text-[--color-text-primary]">
                  {author?.name ?? 'Unknown'}
                </span>
                <span className="text-xs text-[--color-text-muted]">
                  {formatRelativeTime(comment.createdAt)}
                </span>
              </div>
              <p className="text-sm text-[--color-text-muted] leading-relaxed whitespace-pre-wrap">
                {comment.content}
              </p>
            </div>
          </div>
        );
      })}

      {/* Add comment */}
      <div className="flex gap-2.5 pt-1">
        {currentUser && (
          <Avatar name={currentUser.name} color={currentUser.color} size="sm" className="mt-0.5 shrink-0" />
        )}
        <div className="flex-1 space-y-2">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            rows={3}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit();
            }}
          />
          <div className="flex justify-end">
            <Button size="sm" onClick={handleSubmit} disabled={!text.trim()}>
              Comment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
