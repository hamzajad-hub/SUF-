import React, { useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';
import Avatar from '../components/Avatar.jsx';
import PostCard from '../components/PostCard.jsx';
import RightPanel from '../components/RightPanel.jsx';
import Sidebar from '../components/Sidebar.jsx';
import { initialPosts } from '../data/homeData.js';

const POSTS_PER_PAGE = 20;

export default function HomePage({ onLogOut, theme, onToggleTheme }) {
    const [activeItem, setActiveItem] = useState('Home');
    const [message, setMessage] = useState('');
    const [posts, setPosts] = useState(initialPosts);
    const [query, setQuery] = useState('');
    const [pageNotice, setPageNotice] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [savedIds, setSavedIds] = useState(() => {
        try {
            const saved = JSON.parse(readStorage('suf-saved-posts', '[]'));
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    });

    function toggleSaved(postId) {
        setSavedIds((current) => {
            const updated = current.includes(postId)
                ? current.filter((id) => id !== postId)
                : [...current, postId];
            if (!writeStorage('suf-saved-posts', JSON.stringify(updated))) {
                setPageNotice('Browser storage is unavailable. Saved posts will stay available until you leave this page.');
            }
            return updated;
        });
        setCurrentPage(1);
    }

    const visiblePosts = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase().replace('#', '');

        return posts.filter((post) => {
            if (activeItem === 'Saved posts' && !savedIds.includes(post.id)) {
                return false;
            }
            const searchableText = [
                post.author,
                post.title,
                post.body,
                ...post.tags,
            ]
                .join(' ')
                .toLowerCase();

            return searchableText.includes(normalizedQuery);
        });
    }, [posts, query, activeItem, savedIds]);

    const totalPages = Math.max(
        1,
        Math.ceil(visiblePosts.length / POSTS_PER_PAGE),
    );
    const firstPostIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const postsOnCurrentPage = visiblePosts.slice(
        firstPostIndex,
        firstPostIndex + POSTS_PER_PAGE,
    );

    function changeSearch(event) {
        setQuery(event.target.value);
        setCurrentPage(1);
    }

    function changePage(nextPage) {
        setCurrentPage(nextPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function selectNavigation(item) {
        setActiveItem(item);
        setCurrentPage(1);
        setPageNotice(
            (item === 'Home' || item === 'Saved posts')
                ? ''
                : `${item} will be built in the next frontend steps.`,
        );
    }

    function publishPost(event) {
        event.preventDefault();

        if (!message.trim()) {
            return;
        }

        const newPost = {
            id: Date.now(),
            author: 'you',
            initials: 'YO',
            verified: false,
            time: 'now',
            tags: ['community'],
            title: 'New community update',
            body: message.trim(),
            likes: 0,
            comments: 0,
            views: '0',
        };

        setPosts((currentPosts) => [newPost, ...currentPosts]);
        setMessage('');
        setCurrentPage(1);
    }

    return (
        <main className="home-page">
            <header className="home-topbar">
                <a
                    className="home-logo"
                    href="#/home"
                    aria-label="SUF Home"
                >
                    <img
                        src="/logo.png"
                        style={theme === 'light' ? {
                            filter: 'invert(1) hue-rotate(180deg) contrast(1.35)',
                            mixBlendMode: 'multiply',
                        } : undefined}
                        alt="SUF"
                    />
                </a>

                <label className="global-search">
                    <span aria-hidden="true">⌕</span>
                    <input
                        type="search"
                        value={query}
                        onChange={changeSearch}
                        placeholder="Search peers, projects, posts, or #tags"
                    />
                </label>

                <div className="topbar-actions">
                    <button
                        type="button"
                        aria-label="Notifications"
                    >
                        ♢<i />
                    </button>
                    <button
                        className="theme-toggle"
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={
                            theme === 'dark'
                                ? 'Switch to light mode'
                                : 'Switch to dark mode'
                        }
                        title={
                            theme === 'dark'
                                ? 'Switch to light mode'
                                : 'Switch to dark mode'
                        }
                    >
                        {theme === 'dark' ? '☀ Light' : '☾ Dark'}
                    </button>
                    <Avatar
                        initials="YO"
                        small
                    />
                    <button
                        className="logout-button"
                        type="button"
                        onClick={onLogOut}
                    >
                        Log out
                    </button>
                </div>
            </header>

            <div className="home-grid">
                <Sidebar
                    activeItem={activeItem}
                    onSelect={selectNavigation}
                />

                <section className="feed-column">
                    {pageNotice && (
                        <p
                            className="page-notice"
                            role="status"
                        >
                            {pageNotice}
                        </p>
                    )}

                    <form
                        className="create-post"
                        onSubmit={publishPost}
                    >
                        <Avatar
                            initials="YO"
                            small
                        />
                        <textarea
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            placeholder="Share something with the SUF community..."
                            aria-label="New post"
                        />
                        <div className="post-tools">
                            <button type="button">▣ Project</button>
                            <button type="button">▱ Problem</button>
                            <button type="button">⌁ Link</button>
                        </div>
                        <button
                            className="publish-button"
                            type="submit"
                            disabled={!message.trim()}
                        >
                            Post
                        </button>
                    </form>

                    {query && (
                        <p className="search-summary">
                            {visiblePosts.length} result
                            {visiblePosts.length === 1 ? '' : 's'} for “{query}”
                        </p>
                    )}

                    <div className="post-list">
                        {postsOnCurrentPage.map((post) => (
                            <PostCard
                                post={post}
                                key={post.id}
                                saved={savedIds.includes(post.id)}
                                onToggleSaved={() => toggleSaved(post.id)}
                            />
                        ))}

                        {visiblePosts.length === 0 && (
                            <div className="empty-results">
                                <b>{activeItem === 'Saved posts' ? 'No saved posts found.' : 'No matching posts yet.'}</b>
                                <span>Try another name, project, or #tag.</span>
                            </div>
                        )}
                    </div>

                    {visiblePosts.length > 0 && (
                        <nav
                            className="pagination"
                            aria-label="Post pages"
                        >
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() => changePage(currentPage - 1)}
                            >
                                ← Previous
                            </button>
                            <span>
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                type="button"
                                disabled={currentPage === totalPages}
                                onClick={() => changePage(currentPage + 1)}
                            >
                                Next →
                            </button>
                        </nav>
                    )}
                </section>

                <RightPanel />
            </div>

            <footer className="home-footer">
                <strong>SUF · Stack Under Flow</strong>
                <span>Team and project information will be added here.</span>
            </footer>
        </main>
    );
}
