import React, { useState } from 'react';
import { 
  ChevronDown, 
  MoreHorizontal, 
  Music2, 
  PlusCircle, 
  Shuffle, 
  SkipBack, 
  Play, 
  Pause, 
  SkipForward, 
  Repeat, 
  Laptop2, 
  Share2, 
  ListMusic,
  Share,
  Maximize2,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30); // 1:49 out of ~6:00
  const [showComments, setShowComments] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [comments, setComments] = useState([
    {
      user: "Swiftie13",
      time: "2h ago",
      text: "The bridge of this song literally destroyed me. How does she always know exactly how I feel?? 😭",
      likes: "2.4K",
      timestamp: "3:15"
    },
    {
      user: "FolkloreLover",
      time: "5h ago",
      text: "'You're starving til you're not' - that line is pure poetry. I can't stop thinking about it.",
      likes: "842",
    },
    {
      user: "MidnightRain",
      time: "1d ago",
      text: "This production is so crisp. Jack and Taylor are truly a dream team. The synth work here is next level.",
      likes: "1.2K",
      timestamp: "1:45"
    },
    {
      user: "RedTV_Forever",
      time: "3h ago",
      text: "BEST SONG ON THE ALBUM. PERIOD. NO NOTES.",
      likes: "3.1K",
    },
    {
      user: "Augustine",
      time: "12h ago",
      text: "I've had this on repeat for 4 hours straight and I'm still not over it. The way her voice drops at the end... chills.",
      likes: "567",
    }
  ]);

  const commentCount = comments.length + 1695; // Adjusting to keep it around 1.7K

  const formatCommentCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return null;
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment = {
      user: "You",
      time: "just now",
      text: newCommentText,
      likes: "0",
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white px-6 py-4 max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between mb-4 flex-shrink-0">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronDown size={24} />
        </button>
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-0.5">Playing from artist</p>
          <h1 className="text-sm font-bold">Taylor Swift</h1>
        </div>
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <MoreHorizontal size={24} />
        </button>
      </header>

      {/* Main Content / Album Art Area */}
      <div className="flex-1 flex flex-col items-center justify-center mb-4 relative min-h-0">
        <div className="w-full aspect-square bg-zinc-900 rounded-lg shadow-2xl overflow-hidden flex items-center justify-center group cursor-pointer max-h-[40vh]">
           {/* Placeholder for video/large art */}
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
           <Music2 size={64} className="text-zinc-800 group-hover:scale-110 transition-transform duration-500" />
        </div>
        
        <button className="mt-4 flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-xs font-bold transition-all border border-white/5 flex-shrink-0">
          <Music2 size={14} />
          Switch to audio
        </button>
      </div>

      {/* Song Info */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded overflow-hidden shadow-lg flex-shrink-0">
            <img 
              src="https://picsum.photos/seed/opalite/200/200" 
              alt="Album Art" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight truncate">Opalite</h2>
            <p className="text-zinc-400 font-medium truncate">Taylor Swift</p>
          </div>
        </div>
        <button className="text-zinc-400 hover:text-white transition-colors flex-shrink-0">
          <PlusCircle size={28} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 flex-shrink-0">
        <div className="relative h-1 w-full bg-zinc-800 rounded-full overflow-hidden cursor-pointer group">
          <div 
            className="absolute top-0 left-0 h-full bg-white group-hover:bg-green-500 transition-colors" 
            style={{ width: `${progress}%` }} 
          />
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `calc(${progress}% - 6px)` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-bold text-zinc-400 tracking-wider">
          <span>1:49</span>
          <span>-4:10</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Shuffle size={20} />
        </button>
        <button className="text-white hover:scale-110 transition-transform">
          <SkipBack size={32} fill="currentColor" />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-xl"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>
        <button className="text-white hover:scale-110 transition-transform">
          <SkipForward size={32} fill="currentColor" />
        </button>
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Repeat size={20} />
        </button>
      </div>

      {/* Action Bar (YouTube Music Style Comment Button) */}
      <div className="flex items-center justify-between mb-4 px-2 flex-shrink-0">
        <button className="text-zinc-400 hover:text-white transition-colors">
          <ThumbsUp size={22} />
        </button>
        <button className="text-zinc-400 hover:text-white transition-colors">
          <ThumbsDown size={22} />
        </button>
        
        {/* YouTube Music Style Comment Button */}
        <button 
          onClick={() => setShowComments(true)}
          className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-4 py-1.5 rounded-full transition-all active:scale-95"
        >
          <MessageSquare size={18} className="text-white" />
          {commentCount >= 1000 && (
            <span className="text-sm font-bold text-white">{formatCommentCount(commentCount)}</span>
          )}
        </button>

        <button className="text-zinc-400 hover:text-white transition-colors">
          <PlusCircle size={22} />
        </button>
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Share2 size={22} />
        </button>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Laptop2 size={20} />
        </button>
        <button className="text-zinc-400 hover:text-white transition-colors">
          <ListMusic size={20} />
        </button>
      </div>

      {/* Lyrics Card */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#2E6B8E] rounded-2xl p-4 flex flex-col h-40 relative overflow-hidden shadow-2xl flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-widest">Lyrics</h3>
          <div className="flex gap-3">
            <button className="bg-black/20 p-1.5 rounded-full hover:bg-black/30 transition-colors">
              <Share size={14} />
            </button>
            <button className="bg-black/20 p-1.5 rounded-full hover:bg-black/30 transition-colors">
              <Maximize2 size={14} />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto lyrics-scroll space-y-3">
          <p className="text-white/40 text-lg font-bold leading-tight">And don't we try to love love</p>
          <p className="text-white text-lg font-bold leading-tight">We give it all we got (we give it all we got)</p>
          <p className="text-white text-lg font-bold leading-tight">You finally left the table</p>
          <p className="text-white text-lg font-bold leading-tight">And what a simple thought</p>
          <p className="text-white text-lg font-bold leading-tight">You're starving til you're not</p>
        </div>
      </motion.div>

      {/* Comment Drawer */}
      <AnimatePresence>
        {showComments && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowComments(false)}
              className="absolute inset-0 bg-black/60 z-40"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 h-[75%] bg-zinc-900 rounded-t-3xl z-50 flex flex-col shadow-2xl"
            >
              {/* Fixed Header Section */}
              <div className="px-6 pt-4 pb-2 flex-shrink-0">
                <div className="w-12 h-1.5 bg-zinc-700 rounded-full mx-auto mb-6" />
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Comments</h2>
                  <button 
                    onClick={() => setShowComments(false)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
              
              {/* Scrollable Comments Section */}
              <div className="flex-1 overflow-y-auto px-6 space-y-6 pr-4 lyrics-scroll">
                {comments.map((comment, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex-shrink-0 overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/${comment.user === 'You' ? 'me' : comment.user}/40/40`} 
                        alt={comment.user}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-bold">{comment.user}</p>
                        {comment.timestamp && (
                          <span className="bg-green-500/20 text-green-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                            {comment.timestamp}
                          </span>
                        )}
                        <span className="text-zinc-500 text-xs">{comment.time}</span>
                      </div>
                      <p className="text-sm text-zinc-300 leading-relaxed">{comment.text}</p>
                      <div className="flex gap-4 mt-2">
                        <button className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1">
                          <ThumbsUp size={14} /> <span className="text-xs">{comment.likes}</span>
                        </button>
                        <button className="text-zinc-500 hover:text-white transition-colors">
                          <ThumbsDown size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fixed Bottom Input Bar */}
              <form 
                onSubmit={handlePostComment}
                className="px-6 py-4 border-t border-zinc-800 bg-zinc-900 flex-shrink-0 flex gap-4 items-center"
              >
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex-shrink-0 overflow-hidden">
                   <img 
                    src="https://picsum.photos/seed/me/40/40" 
                    alt="Me"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 flex items-center bg-zinc-800 rounded-full px-4 overflow-hidden">
                  <input 
                    type="text"
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="What does this song mean to you?"
                    className="flex-1 bg-transparent py-2.5 text-white text-sm font-medium outline-none placeholder:text-zinc-500"
                  />
                  {newCommentText.trim() && (
                    <button 
                      type="submit"
                      className="text-blue-500 font-bold text-sm ml-2"
                    >
                      Post
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
