import { ArrowUpRight } from 'lucide-react';
import { chapterHref } from '../lib/router';

const LEARN_LINKS = [
  { label: 'About this book', id: 'about' },
  { label: 'Variables', id: 'variables' },
  { label: 'Data types', id: 'data-types' },
  { label: 'pandas: introduction', id: 'pandas-intro' },
  { label: 'The capstone project', id: 'project-intro' },
];

const PRACTICE_LINKS = [
  { label: 'Merging DataFrames', id: 'merging' },
  { label: 'Explode & skills', id: 'explode' },
  { label: 'Histograms', id: 'histograms' },
  { label: 'Box plots', id: 'box-plots' },
  { label: 'Seaborn', id: 'seaborn' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="home-container footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#/" aria-label="Fieldbook home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="32" height="32">
                <rect width="32" height="32" rx="8" fill="#d9f26f" />
                <path d="M10 8h14v4h-9.5v4H22v4h-7.5v4H10V8Z" fill="#12382f" />
                <circle cx="24.5" cy="23" r="3" fill="#d9643a" />
              </svg>
            </span>
            <span>
              <strong>Fieldbook</strong>
              <small>Python for Data Engineers</small>
            </span>
          </a>
          <p>
            A hands-on, browser-based book for learning Python through the work data people actually do. Read a short
            lesson. Solve a lab. Build something you can show.
          </p>
          <span className="footer-badge">Free to read · Progress stays on your device</span>
        </div>

        <nav className="footer-col" aria-label="Learn">
          <h3>Learn</h3>
          <ul>
            {LEARN_LINKS.map((link) => (
              <li key={link.id}>
                <a href={chapterHref(link.id)}>
                  {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Practice">
          <h3>Go deeper</h3>
          <ul>
            {PRACTICE_LINKS.map((link) => (
              <li key={link.id}>
                <a href={chapterHref(link.id)}>
                  {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-note">
          <h3>About the outline</h3>
          <p>
            The chapter sequence follows the course outline of Luke Barousse’s <em>Python for Data Analytics</em> course.
            All lessons, labs, the dataset, and the project walkthroughs here are original. This book is not affiliated
            with or endorsed by the course creator.
          </p>
        </div>
      </div>

      <div className="home-container footer-bottom">
        <span>© 2026 Fieldbook. Built with React and Vite for GitHub Pages.</span>
        <span>Made for learning in public.</span>
      </div>
    </footer>
  );
}
