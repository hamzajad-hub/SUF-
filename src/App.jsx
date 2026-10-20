import React, { useEffect, useState } from 'react';
import { readStorage, writeStorage } from './utils/storage.js';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';

function getPageFromHash() {
    return window.location.hash === '#/home' ? 'home' : 'login';
}

export default function App() {
    const [page, setPage] = useState(getPageFromHash);
    const [theme, setTheme] = useState(() => {
        return readStorage('suf-theme', 'dark');
    });

    useEffect(() => {
        function handleHashChange() {
            setPage(getPageFromHash());
        }

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        document.body.classList.toggle('light-theme', theme === 'light');
        writeStorage('suf-theme', theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((currentTheme) =>
            currentTheme === 'dark' ? 'light' : 'dark',
        );
    }

    function navigate(nextPage) {
        window.location.hash = nextPage === 'home' ? '/home' : '/login';
        setPage(nextPage);
    }

    if (page === 'home') {
        return (
            <HomePage
                onLogOut={() => navigate('login')}
                theme={theme}
                onToggleTheme={toggleTheme}
            />
        );
    }

    return (
        <LoginPage
            onEnter={() => navigate('home')}
            theme={theme}
            onToggleTheme={toggleTheme}
        />
    );
}
