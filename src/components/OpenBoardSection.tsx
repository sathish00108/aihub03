import React, { useMemo, useState } from 'react';
import { MessageSquarePlus, Pin, ThumbsUp, Send, Search } from 'lucide-react';
import { CommunityPost, CommunityTopic } from '../types/hub';

interface OpenBoardSectionProps {
  posts: CommunityPost[];
  onAddPost: (post: {
    authorName: string;
    authorTag?: string;
    topic: CommunityTopic;
    message: string;
  }) => void;
  onUpvotePost: (id: string) => void;
}

const TOPICS: ('All' | CommunityTopic)[] = [
  'All',
  'AI Doubts',
  'Job & Layoff Prep',
  'Small Business AI',
  'Tool Recommendations',
];

const TOPIC_COLORS: Record<CommunityTopic, string> = {
  'AI Doubts': 'bg-[#E0F2FE]',
  'Job & Layoff Prep': 'bg-[#FFE4E6]',
  'Small Business AI': 'bg-[#DCFCE7]',
  'Tool Recommendations': 'bg-[#FEF9C3]',
};

export const OpenBoardSection: React.FC<OpenBoardSectionProps> = ({
  posts,
  onAddPost,
  onUpvotePost,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [authorTag, setAuthorTag] = useState('');
  const [topic, setTopic] = useState<CommunityTopic>('AI Doubts');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [justPosted, setJustPosted] = useState(false);

  const [filterTopic, setFilterTopic] = useState<'All' | CommunityTopic>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) {
      setErrorMsg('Please enter your Name and Message to post.');
      return;
    }
    setErrorMsg('');
    onAddPost({
      authorName: authorName.trim(),
      authorTag: authorTag.trim() || undefined,
      topic,
      message: message.trim(),
    });
    setMessage('');
    setJustPosted(true);
    window.setTimeout(() => setJustPosted(false), 2500);
  };

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...posts]
      .filter((p) => {
        if (filterTopic !== 'All' && p.topic !== filterTopic) return false;
        if (
          q &&
          !p.message.toLowerCase().includes(q) &&
          !p.authorName.toLowerCase().includes(q) &&
          !(p.authorTag || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [posts, filterTopic, searchQuery]);

  return (
    <section className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 bg-[#34D399] border-2 border-black px-2.5 py-0.5 text-xs font-extrabold mb-2">
          <MessageSquarePlus className="w-3.5 h-3.5" />
          <span>Zero Signup • Name-Only Community Wall</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
          Open Conversation Board
        </h1>
        <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1 max-w-2xl">
          Ask any AI doubt, share a free prompt win, or discuss job &amp; small business ideas in
          English or Tanglish—just type your name and post immediately.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Zero-Login Composer */}
        <form onSubmit={handleSubmit} className="lg:col-span-5 neo-card-lg p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-black">
            Post Without Signing Up
          </h2>

          <div className="space-y-1.5">
            <label htmlFor="board-name" className="block text-xs font-extrabold text-black">
              Your Name *
            </label>
            <input
              id="board-name"
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g., Arjun S."
              className="neo-input w-full px-3 py-2.5 text-sm font-semibold"
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="board-tag" className="block text-xs font-extrabold text-black">
                Role / City Tag (Optional)
              </label>
              <input
                id="board-tag"
                type="text"
                value={authorTag}
                onChange={(e) => setAuthorTag(e.target.value)}
                placeholder="Student • Chennai"
                className="neo-input w-full px-3 py-2.5 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="board-topic" className="block text-xs font-extrabold text-black">
                Topic Category
              </label>
              <select
                id="board-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as CommunityTopic)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {TOPICS.filter((t) => t !== 'All').map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="board-message" className="block text-xs font-extrabold text-black">
              Your Question, Tip, or Experience *
            </label>
            <textarea
              id="board-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask a doubt about free courses, layoff prep, or share a prompt that helped you..."
              className="neo-input w-full px-3 py-2.5 text-sm font-semibold resize-y"
              required
            />
          </div>

          {errorMsg && (
            <div className="bg-[#FFE4E6] border-2 border-black px-3 py-2 text-xs font-extrabold text-black">
              {errorMsg}
            </div>
          )}

          {justPosted && (
            <div className="bg-[#DCFCE7] border-2 border-black px-3 py-2 text-xs font-extrabold text-black">
              Posted live to the AI Hub board!
            </div>
          )}

          <button
            type="submit"
            className="neo-btn w-full bg-[#E11D48] text-white py-3 px-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Post Immediately</span>
          </button>
        </form>

        {/* Right: Live Feed */}
        <div className="lg:col-span-7 space-y-4">
          <div className="neo-card p-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-black" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts by keyword, city, or name..."
                className="neo-input w-full pl-10 pr-4 py-2 text-sm font-semibold"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => {
                const active = filterTopic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilterTopic(t)}
                    className={`px-3 py-1.5 text-xs font-extrabold border-2 border-black whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-black text-white shadow-[2px_2px_0px_0px_#E11D48]'
                        : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {visiblePosts.length === 0 ? (
            <div className="neo-card p-8 text-center font-bold text-sm">
              No messages in this topic yet. Be the first to post!
            </div>
          ) : (
            <div className="space-y-4">
              {visiblePosts.map((post) => (
                <article
                  key={post.id}
                  className={`neo-card p-5 space-y-3 ${
                    post.pinned ? 'bg-[#FEF9C3]' : 'bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {post.pinned && (
                        <span className="inline-flex items-center gap-1 bg-[#E11D48] text-white border-2 border-black px-2 py-0.5 text-[11px] font-extrabold">
                          <Pin className="w-3 h-3" />
                          Pinned
                        </span>
                      )}
                      <span
                        className={`border-2 border-black px-2 py-0.5 text-[11px] font-extrabold ${
                          TOPIC_COLORS[post.topic]
                        }`}
                      >
                        {post.topic}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-neutral-600">{post.createdAt}</span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-black leading-relaxed whitespace-pre-wrap">
                    {post.message}
                  </p>

                  <div className="pt-3 border-t-2 border-black flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-extrabold text-black">
                      <span>{post.authorName}</span>
                      {post.authorTag && (
                        <>
                          <span className="mx-1.5 text-neutral-500">·</span>
                          <span className="text-neutral-700 font-bold">{post.authorTag}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onUpvotePost(post.id)}
                      className="neo-btn-sm bg-white hover:bg-[#34D399] px-3 py-1 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer font-mono tabular-nums"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Helpful ({post.helpfulCount})</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
