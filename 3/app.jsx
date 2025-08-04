import React from 'react';
import './app.css';

const App = () => {
  return (
    <div className="container">
      <header className="header">Header</header>
      <main className="main">
        <div className="first-column">
          <section className="hero">Hero</section>
          <aside className="sidebar">Sidebar</aside>
        </div>
        <section className="main-content">
          <article className="main-text">
            Main Content
          </article>
          <section className="extra-content">Extra Content</section>
        </section>
      </main>
      <section className="bottom-content">
        <section className="related-images">Related Images</section>
        <section className="related-posts">Related Posts</section>
      </section>
      <footer className="footer">Footer</footer>
    </div>
  );
};

export default App;
