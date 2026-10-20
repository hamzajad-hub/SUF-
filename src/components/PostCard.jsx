import React, { useState } from 'react';
import Avatar from './Avatar.jsx';
import CodeBlock from './CodeBlock.jsx';

export default function PostCard({ post, saved, onToggleSaved }) {
    const [reported, setReported] = useState(false);
    const [requested, setRequested] = useState(false);
    const [liked, setLiked] = useState(false);
    const [commentsOpen, setCommentsOpen] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [newComments, setNewComments] = useState([]);

    const visibleComments = [...(post.recentComments || []), ...newComments];

    function publishComment(event) {
        event.preventDefault();

        if (!commentText.trim()) {
            return;
        }

        setNewComments((currentComments) => [
            ...currentComments,
            {
                id: Date.now(),
                author: 'you',
                initials: 'YO',
                body: commentText.trim(),
            },
        ]);
        setCommentText('');
    }

    return (
        <article className="post-card">
            <header className="post-author">
                <Avatar initials={post.initials} />
                <div>
                    <b>{post.author}</b>
                    {post.verified && <span className="verified">42 ✓</span>}
                    <span className="post-time">{post.time} ago</span>
                </div>
                <details className="post-options">
                    <summary className="more-button" aria-label={`Post options for ${post.author}`}>
                        •••
                    </summary>
                    <div className="post-options-menu">
                        <button
                            type="button"
                            disabled={reported}
                            onClick={(event) => {
                                setReported(true);
                                event.currentTarget.closest('details').open = false;
                            }}
                        >
                            {reported ? 'Report noted locally' : 'Report'}
                        </button>
                        <button
                            type="button"
                            onClick={(event) => {
                                event.currentTarget.closest('details').open = false;
                                onToggleSaved();
                            }}
                        >
                            {saved ? 'Unsave post' : 'Save post'}
                        </button>
                        <button
                            type="button"
                            disabled={requested || post.author === 'you'}
                            onClick={(event) => {
                                setRequested(true);
                                event.currentTarget.closest('details').open = false;
                            }}
                        >
                            {requested ? 'Request added locally' : 'Send request'}
                        </button>
                    </div>
                </details>
            </header>

            {(reported || requested) && (
                <p className="post-feedback" role="status">
                    {reported && 'Report noted in this preview. '}
                    {requested && `Peer request to ${post.author} added in this preview. `}
                    Backend connection is needed to send it.
                </p>
            )}

            <div className="tag-row">
                {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                ))}
            </div>

            <h2>{post.title}</h2>
            <p>{post.body}</p>

            {post.code && (
                <CodeBlock
                    fileName={post.fileName}
                    lines={post.code}
                />
            )}

            <footer className="post-actions">
                <button
                    className={liked ? 'liked' : ''}
                    type="button"
                    onClick={() => setLiked(!liked)}
                >
                    ♡ {post.likes + (liked ? 1 : 0)}
                </button>
                <button
                    className={commentsOpen ? 'comments-active' : ''}
                    type="button"
                    onClick={() => setCommentsOpen(!commentsOpen)}
                >
                    ▱ {post.comments + newComments.length}
                </button>
                <button type="button">↥ Share</button>

            </footer>

            {commentsOpen && (
                <section className="comments-section">
                    <h3>Discussion</h3>

                    <div className="comment-list">
                        {visibleComments.map((comment) => (
                            <article
                                className="comment-item"
                                key={`${comment.author}-${comment.id}`}
                            >
                                <Avatar
                                    initials={comment.initials}
                                    small
                                />
                                <div>
                                    <b>{comment.author}</b>
                                    <p>{comment.body}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <form
                        className="comment-form"
                        onSubmit={publishComment}
                    >
                        <Avatar
                            initials="YO"
                            small
                        />
                        <input
                            type="text"
                            value={commentText}
                            onChange={(event) =>
                                setCommentText(event.target.value)
                            }
                            placeholder={`Reply to ${post.author}...`}
                            aria-label={`Comment on ${post.author}'s post`}
                        />
                        <button
                            type="submit"
                            disabled={!commentText.trim()}
                        >
                            Send
                        </button>
                    </form>
                </section>
            )}
        </article>
    );
}
