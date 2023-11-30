// src/Card.js
import React from 'react';
import './Card.css'; // Create this CSS file for styling

const Card = ({ rank, suit }) => {
    return (
        <div className={`card ${suit.toLowerCase()}`}>
            <div className="card-content">
                <span className="card-rank">{rank}</span>
                <span className="card-suit">{suit}</span>
            </div>
        </div>
    );
};

export default Card;