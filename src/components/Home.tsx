import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Download,
  FlaskConical,
  ListChecks,
  Sparkles,
} from 'lucide-react';
import jobsCsv from '../data/jobs.csv?raw';
import { chapterCount, chapters, getPartChapters, getPartLabCount, labCount } from '../data';
import { parts } from '../data/parts';
import { chapterHref } from '../lib/router';
import { useProgress } from '../lib/progress';

const PREVIEW_ROWS = [
  { title: 'Cloud Engineer', country: 'Germany', salary: '$80,500', skills: 'Azure · GCP · AWS · Terraform' },
  { title: 'Data Scientist', country: 'United States', salary: '$133,000', skills: 'Machine Learning · Pandas · SQL · Python' },
  { title: 'Data Analyst', country: 'United States', salary: '$105,000', skills: 'Excel · Tableau · Python · SQL' },
  { title: 'BI Developer', country: 'United States', salary: '$52,500', skills: 'Tableau · Excel · Python · Azure' },
  { title: 'Data Scientist', country: 'United Kingdom', salary: '$119,000', skills: 'Pandas · Statistics · TensorFlow · Python' },
];

const CHAPTER_STEPS = [
  {
    num: '01',
    title: 'Read the idea',
    icon: BookOpen,
    text: 'Short lessons with worked examples and the reasoning behind each rule. No mystery syntax.',
  },
  {
    num: '02',
    title: 'Trace an example',
    icon: Code2,
    text: 'Type it, change a value, and predict the output before you run it. That is where understanding starts.',
  },
  {
    num: '03',
    title: 'Solve the lab',
    icon: FlaskConical,
    text: 'Write Python in your browser, check your answer, and take a hint only after a real attempt.',
  },
  {
    num: '04',
    title: 'Compare the walkthrough',
    icon: ListChecks,
    text: 'See the reasoning step by step, pick up a cleaner approach, then mark the chapter complete.',
  },
];

function downloadDataset() {
  const blob = new Blob([jobsCsv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'jobs.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Home() {
  const { labsDoneCount, labTotal, lastChapter, chaptersDoneCount, chapterTotal } = useProgress();
  const continueChapter = lastChapter ? chapters.find((chapter) => chapter.id === lastChapter) : undefined;
  const startHref = chapterHref(continueChapter?.id ?? 'about');
  const startLabel = continueChapter ? `Continue: ${continueChapter.shortTitle ?? continueChapter.title}` : 'Start reading';
  const capstonePart = parts.find((part) => part.id === 'part-4');
  const capstoneChapters = getPartChapters('part-4');
  const capstoneQuestions = capstoneChapters.filter((chapter) => chapter.id.startsWith('project-q'));

  const scrollToSyllabus = () => document.getElementById('syllabus')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <main className="home" id="main-content">
      <section className="hero">
        <div className="home-container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <i className="eyebrow-dot" aria-hidden="true" /> A practical fieldbook for data people
            </span>
            <h1 className="hero-title">
              Python for the people who <em>move data.</em>
            </h1>
            <p className="hero-lead">
              A hands-on fieldbook for data engineers: Python foundations, pandas, matplotlib, seaborn, and a complete
              job-market project. Read a short lesson, solve a lab in your browser, then compare your work with a clear
              walkthrough.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href={startHref}>
                {startLabel}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <button type="button" className="btn btn-outline btn-lg" onClick={scrollToSyllabus}>
                Explore the syllabus
                <ChevronDown size={18} aria-hidden="true" />
              </button>
            </div>

            <ul className="hero-proof" aria-label="What you get">
              <li>
                <Check size={15} strokeWidth={3} aria-hidden="true" /> No install needed
              </li>
              <li>
                <Check size={15} strokeWidth={3} aria-hidden="true" /> Labs run in your browser
              </li>
              <li>
                <Check size={15} strokeWidth={3} aria-hidden="true" /> {chapterCount} chapters, {labCount} labs
              </li>
            </ul>

            {chaptersDoneCount > 0 && (
              <p className="hero-returning">
                Welcome back. You have finished <strong>{chaptersDoneCount}</strong> of {chapterTotal} chapters and passed{' '}
                <strong>{labsDoneCount}</strong> of {labTotal} labs.
              </p>
            )}
          </div>

          <div className="hero-stage" aria-hidden="true">
            <div className="stage-sun" />
            <div className="stage-dots" />

            <div className="book-cover">
              <span className="book-spine" />
              <div className="book-cover-top">
                <span>Fieldbook</span>
                <span>Vol. 01</span>
              </div>
              <div className="book-cover-title">
                Python <em>for</em>
                <br />
                Data
                <br />
                Engineers
              </div>
              <span className="book-cover-line" />
              <p className="book-cover-sub">Read the idea. Run the code. Build the project.</p>
              <div className="book-cover-foot">
                <span>{chapterCount} chapters · {labCount} labs</span>
                <span className="book-seal">F</span>
              </div>
            </div>

            <div className="stage-editor">
              <div className="stage-editor-bar">
                <span className="editor-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="stage-editor-file">skills.py</span>
                <span className="stage-editor-tag">Lab 2.11</span>
              </div>
              <pre className="stage-code">
                <span className="sc-com"># Which skills show up most?</span>
                {'\n'}
                <span className="sc-name">skills</span> = (jobs[<span className="sc-str">"job_skills"</span>]{'\n'})
                {'\n'}    .<span className="sc-fn">str</span>.<span className="sc-fn">split</span>(<span className="sc-str">";"</span>){'\n'}
                {'\n'}    .<span className="sc-fn">explode</span>(){'\n'}
                {'\n'}    .<span className="sc-fn">value_counts</span>(){'\n'}
                {'\n'})
              </pre>
              <div className="stage-chart">
                <div className="stage-chart-title">
                  <span>Top skills</span>
                  <span className="stage-chart-note">by postings</span>
                </div>
                {[
                  ['Python', '88%'],
                  ['SQL', '76%'],
                  ['AWS', '52%'],
                  ['Spark', '39%'],
                ].map(([skill, width]) => (
                  <div className="stage-bar-row" key={skill}>
                    <span>{skill}</span>
                    <span className="stage-bar">
                      <i style={{ width }} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="stage-pass">
              <CheckCircle2 size={15} /> Check passed
            </div>
            <div className="stage-note">
              <Sparkles size={14} /> Learn by doing
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Fieldbook at a glance">
        <div className="home-container stats-grid">
          <div className="stat">
            <span className="stat-num">{chapterCount}</span>
            <span className="stat-label">Chapters</span>
            <span className="stat-note">From first variable to finished project</span>
          </div>
          <div className="stat">
            <span className="stat-num">{labCount}</span>
            <span className="stat-label">Guided labs</span>
            <span className="stat-note">Write code, run it, check your answer</span>
          </div>
          <div className="stat">
            <span className="stat-num">4</span>
            <span className="stat-label">Portfolio questions</span>
            <span className="stat-note">Answered with data, charts, and a README</span>
          </div>
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">Installs needed</span>
            <span className="stat-note">Python runs inside your browser</span>
          </div>
        </div>
      </section>

      <section className="home-section syllabus" id="syllabus">
        <div className="home-container">
          <div className="section-intro">
            <div>
              <span className="eyebrow">The syllabus</span>
              <h2>Five parts. One finished project.</h2>
            </div>
            <p>
              Follow the book from start to finish, or jump to the skill you need. Every chapter follows the same rhythm:
              a clear idea, worked examples, labs you can run, and a walkthrough that explains the thinking.
            </p>
          </div>

          <div className="parts-grid">
            {parts
              .filter((part) => part.id !== 'part-4')
              .map((part) => {
                const partChapters = getPartChapters(part.id);
                const partLabs = getPartLabCount(part.id);
                return (
                  <article key={part.id} className={`part-card tone-${part.tone}`}>
                    <div className="part-card-top">
                      <span className="part-card-num">{part.num}</span>
                      <span className="part-card-eyebrow">{part.eyebrow}</span>
                    </div>
                    <h3>{part.title}</h3>
                    <p className="part-card-blurb">{part.blurb}</p>
                    <div className="part-card-meta">
                      <span>
                        <BookOpen size={14} aria-hidden="true" /> {partChapters.length} chapters
                      </span>
                      {partLabs > 0 && (
                        <span>
                          <FlaskConical size={14} aria-hidden="true" /> {partLabs} labs
                        </span>
                      )}
                    </div>
                    <details className="part-details">
                      <summary>
                        View chapter list <ChevronDown size={16} aria-hidden="true" />
                      </summary>
                      <ol>
                        {partChapters.map((chapter) => (
                          <li key={chapter.id}>
                            <a href={chapterHref(chapter.id)}>
                              <span className="part-ch-num">{chapter.num}</span>
                              <span className="part-ch-title">{chapter.shortTitle ?? chapter.title}</span>
                              {chapter.exercises?.length ? (
                                <span className="part-ch-tag">{chapter.exercises.length} labs</span>
                              ) : chapter.quiz?.length ? (
                                <span className="part-ch-tag">quiz</span>
                              ) : null}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </details>
                  </article>
                );
              })}

            {capstonePart && (
              <article className={`part-card part-card-featured tone-${capstonePart.tone}`}>
                <div className="featured-copy">
                  <div className="part-card-top">
                    <span className="part-card-num">{capstonePart.num}</span>
                    <span className="part-card-eyebrow">{capstonePart.eyebrow}</span>
                  </div>
                  <h3>{capstonePart.title}</h3>
                  <p className="part-card-blurb">{capstonePart.blurb}</p>
                  <div className="part-card-meta">
                    <span>
                      <BookOpen size={14} aria-hidden="true" /> {capstoneChapters.length} chapters
                    </span>
                    <span>
                      <Sparkles size={14} aria-hidden="true" /> {capstoneQuestions.length} portfolio questions
                    </span>
                  </div>
                  <a className="featured-cta" href={chapterHref('project-intro')}>
                    Start the capstone <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="featured-questions">
                  <span className="featured-questions-label">The four questions</span>
                  <ol>
                    {capstoneQuestions.map((chapter) => (
                      <li key={chapter.id}>
                        <a href={chapterHref(chapter.id)}>
                          <span>{chapter.shortTitle ?? chapter.title}</span>
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ol>
                  <p className="featured-foot">
                    Plus Git &amp; GitHub setup, a README template, sharing notes, and a wrap-up. The project is guided
                    step by step.
                  </p>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="home-section method-section">
        <div className="home-container">
          <div className="method-band">
            <div className="method-head">
              <span className="eyebrow eyebrow-light">How a chapter works</span>
              <h2>A loop that actually teaches.</h2>
              <p>
                Reading alone feels like progress. Typing, checking, and fixing is what makes Python stick. Each chapter
                is built around that loop.
              </p>
            </div>
            <div className="method-steps">
              {CHAPTER_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div className="method-step" key={step.num}>
                    <span className="method-step-num">{step.num}</span>
                    <span className="method-step-icon" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section dataset-section" id="dataset">
        <div className="home-container dataset-grid">
          <div className="dataset-copy">
            <span className="eyebrow">The dataset</span>
            <h2>One small table. A lot of real practice.</h2>
            <p>
              Every lab from pandas onward uses a compact job postings file that ships with the book. It is small enough
              to reason about, messy enough to need cleaning, and rich enough for four real questions.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={17} aria-hidden="true" /> <span><strong>72 postings</strong> across eight data and cloud roles.</span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" /> <span><strong>17 columns</strong>: dates, salaries, countries, work setting, skills, and benefits.</span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" /> <span><strong>Six missing salaries</strong> so you can practise dropping and group-level filling.</span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" /> <span><strong>A synthetic sample</strong> built for this book, not real market data.</span>
              </li>
            </ul>
            <div className="dataset-actions">
              <button type="button" className="btn btn-primary" onClick={downloadDataset}>
                <Download size={16} aria-hidden="true" /> Download jobs.csv
              </button>
              <a className="text-link" href={chapterHref('pandas-intro')}>
                Start with pandas <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="data-preview">
            <div className="data-preview-head">
              <span className="data-preview-file">
                <Database size={15} aria-hidden="true" /> data/jobs.csv
              </span>
              <span className="data-preview-pill">72 rows × 17 columns</span>
            </div>
            <div className="data-preview-scroll">
              <table>
                <thead>
                  <tr>
                    <th>job_title</th>
                    <th>job_country</th>
                    <th>salary_year_avg</th>
                    <th>job_skills</th>
                  </tr>
                </thead>
                <tbody>
                  {PREVIEW_ROWS.map((row, index) => (
                    <tr key={index}>
                      <td className="data-strong">{row.title}</td>
                      <td>{row.country}</td>
                      <td className="data-num">{row.salary}</td>
                      <td className="data-skills">{row.skills}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="data-preview-foot">
              <span>Preview of the first five rows</span>
              <span>Python · SQL · Spark · Airflow · dbt · AWS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-cta">
        <div className="home-container">
          <div className="home-cta-card">
            <span className="home-cta-mark" aria-hidden="true">
              <Sparkles size={22} />
            </span>
            <span className="eyebrow">Ready when you are</span>
            <h2>Your first variable is one click away.</h2>
            <p>
              No account, no setup, no pressure. Start at the beginning, or pick up from the chapter you left open.
            </p>
            <div className="home-cta-actions">
              <a className="btn btn-primary btn-lg" href={startHref}>
                {startLabel}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-outline btn-lg" href={chapterHref('project-intro')}>
                Peek at the capstone
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
