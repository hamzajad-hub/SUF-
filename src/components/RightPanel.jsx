import React, { useState } from 'react';
import {
    recentDiscussions,
    suggestedPeers,
    trendingProjects,
} from '../data/homeData.js';
import Avatar from './Avatar.jsx';

export default function RightPanel() {
    const [addedPeers, setAddedPeers] = useState([]);

    function togglePeer(name) {
        setAddedPeers((currentPeers) =>
            currentPeers.includes(name)
                ? currentPeers.filter((peer) => peer !== name)
                : [...currentPeers, name],
        );
    }

    return (
        <aside className="right-panel">
            <section className="side-card">
                <div className="side-title">
                    <h2>🔥 Trending Projects</h2>
                    <button type="button">See all →</button>
                </div>
                {trendingProjects.map((project) => (
                    <div
                        className="trend-item"
                        key={project.name}
                    >
                        <span>{project.rank}</span>
                        <div>
                            <b>{project.name}</b>
                            <small>{project.detail}</small>
                        </div>
                        <strong>↑ {project.change}</strong>
                    </div>
                ))}
            </section>

            <section className="side-card">
                <div className="side-title">
                    <h2>♧ Add Peers</h2>
                    <button type="button">See all →</button>
                </div>
                {suggestedPeers.map((peer) => {
                    const added = addedPeers.includes(peer.name);

                    return (
                        <div
                            className="peer-item"
                            key={peer.name}
                        >
                            <Avatar
                                initials={peer.initials}
                                small
                            />
                            <div>
                                <b>{peer.name}</b>
                                <small>{peer.detail}</small>
                            </div>
                            <button
                                className={added ? 'peer-added' : ''}
                                type="button"
                                onClick={() => togglePeer(peer.name)}
                            >
                                {added ? '✓' : '+'}
                            </button>
                        </div>
                    );
                })}
            </section>

            <section className="side-card">
                <div className="side-title">
                    <h2>▱ Recent Discussions</h2>
                    <button type="button">See all →</button>
                </div>
                {recentDiscussions.map((discussion) => (
                    <button
                        className="discussion-item"
                        type="button"
                        key={discussion.title}
                    >
                        <span>⌁</span>
                        <span>
                            <b>{discussion.title}</b>
                            <small>{discussion.meta}</small>
                        </span>
                    </button>
                ))}
            </section>
        </aside>
    );
}
