import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, User } from 'lucide-react';

interface Comment {
  id: string;
  user: string;
  avatar?: string;
  text: string;
  date: string;
  likes: number;
}

export const CommentsSection = () => {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      user: 'NeonSamurai',
      text: 'The animation quality in this season is absolutely insane! The neon aesthetic is perfect.',
      date: '2 hours ago',
      likes: 124,
    },
    {
      id: '2',
      user: 'CyberGhost',
      text: 'Can\'t wait for the next episode. That cliffhanger was brutal!',
      date: '5 hours ago',
      likes: 89,
    },
  ]);

  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      user: 'You',
      text: newComment,
      date: 'Just now',
      likes: 0,
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  return (
    <section className="py-12 px-6 lg:px-20 bg-background/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl mb-8 neon-text-purple">Discussion</h2>

        {/* Post Comment */}
        <form onSubmit={handleSubmit} className="mb-12 relative">
          <div className="glass-card p-4 rounded-xl flex gap-4 items-start border-neon-purple/30 focus-within:border-neon-purple/60 transition-colors">
            <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
              <User className="text-neon-purple" size={20} />
            </div>
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Join the discussion..."
                className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-gray-500 resize-none h-24"
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  className="bg-neon-purple px-6 py-2 rounded-full font-bold hover:bg-neon-purple/80 transition-all flex items-center gap-2"
                >
                  Post <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Comments List */}
        <div className="space-y-6">
          {comments.map((comment, index) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 rounded-xl border-l-4 border-l-neon-purple/50"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                    <User size={16} />
                  </div>
                  <div>
                    <span className="font-bold text-neon-blue">{comment.user}</span>
                    <span className="text-gray-500 text-xs ml-3">{comment.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">{comment.text}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
                <button className="hover:text-neon-purple transition-colors">Reply</button>
                <button className="hover:text-neon-purple transition-colors">Like ({comment.likes})</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
