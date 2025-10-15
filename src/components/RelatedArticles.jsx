import React from 'react';
import ArticleCard from './ArticleCard';
import './RelatedArticles.css';

const articlesData = [
  {
    id: 1,
    // Using absolute paths starting from public root for images
    image: '/Rectangle466.png', 
    title: 'How To Protect Threats From Hackers',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    id: 2,
    image: '/Rectangle467.png',
    title: 'How To Protect Threats From Hackers',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    id: 3,
    image: '/Rectangle468.png',
    title: 'How To Protect Threats From Hackers',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    id: 4,
    image: '/Rectangle469.png',
    title: 'How To Protect Threats From Hackers',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
];

function RelatedArticles() {
  return (
    <section className="related-articles-section">
      {/* New Inner container for centering and padding */}
      <div className="related-articles-inner"> 
        <h2 className="section-title">Related Articles</h2>
        <div className="articles-grid">
          {articlesData.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default RelatedArticles;