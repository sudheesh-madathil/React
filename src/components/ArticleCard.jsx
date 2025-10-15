import React from 'react';
import './ArticleCard.css'; // For styles specific to the card

function ArticleCard({ article }) {
  return (
    <div className="article-card">
      <div className="card-image-container" style={{ backgroundImage: `url(${article.image})` }}>
        {/* The image is set as a background to handle aspect ratio and cover */}
      </div>
      <div className="card-content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <button className="learn-more-button">Learn More</button>
      </div>
    </div>
  );
}

export default ArticleCard;