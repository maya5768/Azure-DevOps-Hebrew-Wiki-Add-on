import React, { useState } from 'react';
import { MessageSquare, Reply, ThumbsUp, MoreHorizontal, Send } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
  replies?: Comment[];
  isLiked?: boolean;
}

const mockComments: Comment[] = [
  {
    id: '1',
    author: 'יוסי כהן',
    avatar: '👨‍💻',
    content: 'המדריך מאוד מועיל! יש כמה נקודות שכדאי להוסיף בנושא האבטחה.',
    timestamp: '2024-01-15T10:30:00',
    likes: 5,
    isLiked: false,
    replies: [
      {
        id: '1-1',
        author: 'שרה לוי',
        avatar: '👩‍💼',
        content: 'מסכימה איתך. אוסיף סעיף נפרד על אבטחה השבוע.',
        timestamp: '2024-01-15T11:15:00',
        likes: 2,
        isLiked: true
      }
    ]
  },
  {
    id: '2',
    author: 'דן אברהם',
    avatar: '🧑‍🔬',
    content: 'האם יש דוגמאות קוד נוספות? הייתי רוצה לראות יישום מעשי יותר.',
    timestamp: '2024-01-14T16:45:00',
    likes: 3,
    isLiked: true
  },
  {
    id: '3',
    author: 'מיכל רוזן',
    avatar: '👩‍🎨',
    content: 'העיצוב של הממשק נראה מעולה! כל הכבוד על הקפדה על פרטי RTL.',
    timestamp: '2024-01-14T09:20:00',
    likes: 8,
    isLiked: false
  }
];

export function CommentsModule() {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  const handleLike = (commentId: string) => {
    const updateComments = (comments: Comment[]): Comment[] => {
      return comments.map(comment => {
        if (comment.id === commentId) {
          return {
            ...comment,
            isLiked: !comment.isLiked,
            likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
          };
        }
        if (comment.replies) {
          return { ...comment, replies: updateComments(comment.replies) };
        }
        return comment;
      });
    };
    setComments(updateComments(comments));
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: 'אתה',
        avatar: '👤',
        content: newComment,
        timestamp: new Date().toISOString(),
        likes: 0,
        isLiked: false
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const handleAddReply = (parentId: string) => {
    if (replyContent.trim()) {
      const reply: Comment = {
        id: `${parentId}-${Date.now()}`,
        author: 'אתה',
        avatar: '👤',
        content: replyContent,
        timestamp: new Date().toISOString(),
        likes: 0,
        isLiked: false
      };

      const updateComments = (comments: Comment[]): Comment[] => {
        return comments.map(comment => {
          if (comment.id === parentId) {
            return {
              ...comment,
              replies: [...(comment.replies || []), reply]
            };
          }
          if (comment.replies) {
            return { ...comment, replies: updateComments(comment.replies) };
          }
          return comment;
        });
      };

      setComments(updateComments(comments));
      setReplyContent('');
      setReplyingTo(null);
    }
  };

  const renderComment = (comment: Comment, isReply: boolean = false) => (
    <div key={comment.id} className={`${isReply ? 'mr-12 mt-4' : 'mb-6'} bg-white rounded-lg border border-gray-200 p-4`}>
      <div className="flex items-start space-x-reverse space-x-3">
        <div className="text-2xl">{comment.avatar}</div>
        <div className="flex-1">
          <div className="flex items-center space-x-reverse space-x-2 mb-2">
            <span className="font-semibold text-gray-900">{comment.author}</span>
            <span className="text-sm text-gray-500">
              {new Date(comment.timestamp).toLocaleDateString('he-IL')} {new Date(comment.timestamp).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-3">{comment.content}</p>
          
          <div className="flex items-center space-x-reverse space-x-4">
            <button
              onClick={() => handleLike(comment.id)}
              className={`flex items-center space-x-reverse space-x-1 px-3 py-1 rounded-full transition-colors ${
                comment.isLiked
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm">{comment.likes}</span>
            </button>
            
            {!isReply && (
              <button
                onClick={() => setReplyingTo(comment.id)}
                className="flex items-center space-x-reverse space-x-1 px-3 py-1 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Reply className="w-4 h-4" />
                <span className="text-sm">הגב</span>
              </button>
            )}
            
            <button className="p-1 text-gray-400 hover:text-gray-600 rounded transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          
          {replyingTo === comment.id && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="כתוב תגובה..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
              <div className="flex items-center justify-between mt-2">
                <div className="flex space-x-reverse space-x-2">
                  <button
                    onClick={() => handleAddReply(comment.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    שלח תגובה
                  </button>
                  <button
                    onClick={() => {
                      setReplyingTo(null);
                      setReplyContent('');
                    }}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    ביטול
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {comment.replies && comment.replies.map(reply => renderComment(reply, true))}
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Comments Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center space-x-reverse space-x-3">
          <MessageSquare className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">דיונים ותגובות</h2>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
            {comments.length} תגובות
          </span>
        </div>
      </div>

      {/* New Comment */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-start space-x-reverse space-x-3">
          <div className="text-2xl">👤</div>
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="הוסף תגובה לדף זה..."
              className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={4}
            />
            <div className="flex items-center justify-between mt-3">
              <button
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="flex items-center space-x-reverse space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>פרסם תגובה</span>
              </button>
              <span className="text-sm text-gray-500">
                Ctrl + Enter לפרסום מהיר
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="flex-1 overflow-y-auto p-6">
        {comments.length > 0 ? (
          <div>
            {comments.map(comment => renderComment(comment))}
          </div>
        ) : (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">אין תגובות עדיין</h3>
            <p className="text-gray-500">היה הראשון להגיב על דף זה</p>
          </div>
        )}
      </div>
    </div>
  );
}