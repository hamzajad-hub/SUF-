import React from 'react';

export default function Avatar({ initials, small = false }) {
    return (
        <span className={small ? 'avatar avatar-small' : 'avatar'}>
            {initials}
            <i aria-label="Online" />
        </span>
    );
}
