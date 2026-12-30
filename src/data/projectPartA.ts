import type { ChapterDraft } from './types';
import { PROJECT_CONTEXT, PROJECT_LABEL } from './contexts';

export const projectPartA: ChapterDraft[] = [
  {
    id: 'project-intro',
    part: 'part-4',
    title: 'Capstone: project intro',
    shortTitle: 'Project intro',
    dek: 'Turn the job postings sample into four clear answers, four charts, and a README you can show.',
    minutes: 11,
    source: 'Project · Project: Intro',
    kind: 'project',
    context: PROJECT_CONTEXT,
    contextLabel: PROJECT_LABEL,
    objectives: [
      'Understand the dataset, the four project questions, and the deliverables.',
      'Plan a small analysis before writing code.',
      'Know what a complete answer includes.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'You have the tools. Now you need a question worth answering. In this capstone you will analyze **72 job postings** and answer four questions a real data team might ask before planning a hiring or learning strategy.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'About the dataset',
        text: 'The dataset in `data/jobs.csv` is a compact teaching sample created for this book. It is synthetic, but its columns and patterns are designed to behave like a real job-postings extract. Use it to practise the method; do not quote its numbers as facts about the real market.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Open the project: load and look',
        runnable: true,
        code: `print(f"Loaded {len(jobs)} postings from {jobs[\'job_country\'].nunique()} countries")
print(jobs[["job_title", "job_country", "salary_year_avg"]].head())`,
      },
      { type: 'h', text: 'What is in each row?' },
      {
        type: 'table',
        headers: ['Column', 'What it holds'],
        rows: [
          ['`job_id`', 'Unique posting identifier, such as `JOB-001`'],
          ['`job_title`, `job_title_short`', 'Role name and a shorter label for grouping'],
          ['`job_category`', 'Broad family: Data Engineering, Data Analytics, Data Science, Cloud'],
          ['`company_name`', 'Employer name'],
          ['`job_location`, `job_country`', 'City and country of the posting'],
          ['`job_schedule_type`', 'Full-time, Contractor, or Part-time'],
          ['`job_work_from_home`', '`True` if remote'],
          ['`job_posted_date`', 'Date the posting appeared (2023–2024)'],
          ['`salary_year_avg`, `salary_hourly_avg`', 'Average pay; missing for some postings'],
          ['`job_skills`', 'Semicolon-separated skills, such as `Python;SQL;Spark`'],
          ['`job_health_insurance`, `job_no_degree_mention`', 'Benefit and education flags'],
        ],
      },
      { type: 'h', text: 'The four questions' },
      {
        type: 'table',
        headers: ['Question', 'Your output'],
        rows: [
          ['**Q1 · Skill demand** — Which skills appear most often in postings?', 'A ranked horizontal bar chart of the top 10 skills by share of postings'],
          ['**Q2 · Skills trend** — Which skills are gaining or losing ground over time?', 'A multi-line chart of monthly mention share for the top five skills'],
          ['**Q3 · Salary analysis** — Do remote roles pay more than on-site roles?', 'A grouped bar chart of median yearly salary by role and work setting'],
          ['**Q4 · Optimal skills** — Which skills combine high demand with high pay?', 'A labelled scatter plot of skill demand vs. median salary'],
        ],
      },
      { type: 'h', text: 'What you deliver' },
      {
        type: 'list',
        items: [
          'A notebook or script that runs from top to bottom and reproduces every number and chart.',
          'Four charts, each with a title, axis labels, and a readable order.',
          'A README with a short answer to each question: one claim, one or two numbers, and one caveat.',
          'A short “data notes” section that explains the sample, missing salaries, and any cleaning choices.',
        ],
      },
      {
        type: 'callout',
        tone: 'idea',
        title: 'One question, one chart, one sentence',
        text: 'Do not build ten charts. Build four that each answer one question. A strong portfolio project is easy to read in two minutes and honest about what the data can and cannot support.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Work in a copy',
        text: 'If you use your own notebook, copy `jobs.csv` into a `data/` folder and write your work in a separate file. In the browser labs, each question has a full solution you can run and edit. Try to write your own version first.',
      },
    ],
  },
  {
    id: 'git-github',
    part: 'part-4',
    title: 'Git & GitHub setup',
    shortTitle: 'Git & GitHub',
    dek: 'Put your project under version control, write a useful README, and publish it without fear.',
    minutes: 13,
    source: 'Project · Git & GitHub Setup',
    kind: 'project',
    objectives: [
      'Explain what Git tracks and why commits matter.',
      'Initialize a repository and push it to GitHub.',
      'Write a `.gitignore` and a README that helps a reader.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**Git** is a version control system. It saves snapshots of your project called **commits**, so you can see what changed, go back, and share work. **GitHub** hosts Git repositories online. For a portfolio project, a clean GitHub repository is often the first thing a reviewer opens.',
      },
      {
        type: 'table',
        headers: ['Term', 'Plain meaning'],
        rows: [
          ['Repository (repo)', 'A project folder that Git tracks'],
          ['Commit', 'A saved snapshot with a message'],
          ['Branch', 'A line of work; `main` is the default'],
          ['Remote', 'A copy of the repo somewhere else, usually GitHub'],
          ['Push / pull', 'Send commits to the remote / bring remote commits down'],
        ],
      },
      { type: 'h', text: 'Create the repository and make the first commit' },
      {
        type: 'code',
        lang: 'bash',
        caption: 'Run these from your project folder',
        code: `git init
git status

# Add a .gitignore before your first commit
git add .
git commit -m "Initial commit: project setup"

git branch -M main
git remote add origin https://github.com/YOUR-NAME/job-market-analysis.git
git push -u origin main`,
      },
      {
        type: 'p',
        text: 'Create the empty repository on GitHub first, then copy its URL. If GitHub asks for a password, use a personal access token or sign in with GitHub Desktop or the GitHub CLI. Never paste a token into a file that gets committed.',
      },
      {
        type: 'code',
        lang: 'text',
        caption: '.gitignore',
        code: `.venv/
__pycache__/
.ipynb_checkpoints/
output/
.env
*.local`,
      },
      { type: 'h', text: 'What belongs in the repo?' },
      {
        type: 'code',
        lang: 'text',
        caption: 'A clean project structure',
        code: `job-market-analysis/
├── README.md
├── requirements.txt
├── .gitignore
├── data/
│   └── jobs.csv
├── notebooks/
│   └── job_market_analysis.ipynb
└── charts/
    ├── 01_skill_demand.png
    ├── 02_skills_trend.png
    ├── 03_salary_comparison.png
    └── 04_optimal_skills.png`,
      },
      {
        type: 'p',
        text: 'Commit the raw data only if you are allowed to share it and it is small. Commit the notebook or script, the README, `requirements.txt`, and the charts you want the reader to see. Do not commit virtual environments, secrets, or messy scratch files.',
      },
      { type: 'h', text: 'A README that respects the reader' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Title and one-sentence summary:** what question does this project answer?',
          '**Chart or screenshot:** show the most interesting result near the top.',
          '**Data:** where it came from, how many rows, and its limits.',
          '**Method:** two or three sentences on how you cleaned and analyzed it.',
          '**Findings:** one short section per question, with a chart and a sentence.',
          '**How to run it:** environment, install command, and notebook name.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Commit small, commit often',
        text: 'A commit message should finish the sentence “This commit will…”. Examples: “Add skill demand chart”, “Handle missing salaries by role”. Small commits make your work easier to follow and easier to undo.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Never commit secrets',
        text: 'API keys, database passwords, and personal tokens do not belong in a notebook or a `.env` file that Git tracks. Add `.env` to `.gitignore` before your first commit. If a secret is ever committed, rotate it immediately; deleting the file is not enough.',
      },
    ],
  },
  {
    id: 'project-q1',
    part: 'part-4',
    title: 'Question 1: skill demand',
    shortTitle: 'Q1 · Skill demand',
    dek: 'Which skills appear in the largest share of job postings?',
    minutes: 20,
    source: 'Project · Question #1: Skill Demand',
    kind: 'project',
    context: PROJECT_CONTEXT,
    contextLabel: PROJECT_LABEL,
    objectives: [
      'Turn a semicolon-separated skill list into one row per skill.',
      'Measure demand as the share of all postings that mention a skill.',
      'Draw a sorted, labelled horizontal bar chart of the top 10 skills.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**The question:** which skills should a data team prioritize learning, based on how often they appear in postings? The raw data gives you one cell per posting: `Python;SQL;Spark`. The first job is to turn that cell into a count.',
      },
      { type: 'h', text: 'Plan before code' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Split `job_skills` on `";"` and explode the list so each posting contributes one row per skill.',
          'Strip whitespace so `" SQL"` and `"SQL"` are not counted as different skills.',
          'Count mentions per skill and divide by the total number of postings (72). Multiply by 100 for a percentage.',
          'Keep the top 10, sort them, and draw a horizontal bar chart with value labels.',
        ],
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Why share of postings, not share of mentions?',
        text: 'A posting can list five to ten skills, so one long list can dominate raw mention counts. “X% of postings mention this skill” is easier to interpret: if a skill appears in 46 of 72 postings, that is 63.9% of postings.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Full solution for Q1 — press Run to execute on the 72-row dataset',
        runnable: true,
        code: `import matplotlib.pyplot as plt

exploded = jobs.assign(skill=jobs["job_skills"].str.split(";")).explode("skill")
exploded["skill"] = exploded["skill"].str.strip()

total_postings = len(jobs)
top_skills = exploded["skill"].value_counts().head(10)
share = (top_skills / total_postings * 100).round(1)
share.name = "share_pct"

fig, ax = plt.subplots(figsize=(9, 5))
labels = [f"{value:.1f}%" for value in share.values[::-1]]
bars = ax.barh(share.index[::-1], share.values[::-1], color="#2f6f5e")
ax.bar_label(bars, labels=labels, padding=4, color="#24332f")
ax.set_title("The skills employers ask for most", loc="left", fontsize=15, fontweight="bold")
ax.set_xlabel("Share of all job postings (%)")
ax.set_xlim(0, share.max() + 14)
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()

print("Top 5 skills by share of postings:")
print(share.head(5).to_string())`,
      },
      { type: 'h', text: 'How to read the result' },
      {
        type: 'p',
        text: 'The chart ranks skills by the percentage of all 72 postings that mention them. The exact percentages depend on this teaching sample, so write your sentence about the sample, not about the whole world. For example: “Python and SQL are the most requested skills in this sample, each appearing in roughly two-thirds of postings.”',
      },
      {
        type: 'list',
        items: [
          '**Bars sorted, largest on top:** the reader knows where to start.',
          '**Percentages on each bar:** no one has to estimate from the axis.',
          '**Title states the topic, axis states the unit:** “Share of all job postings (%)”.',
          '**README answer:** one claim, two numbers, one caveat about the 72-row sample.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Make it yours',
        text: 'Repeat the chart for one role, such as Data Engineer, and compare it with the overall ranking. Or measure “share of postings within each job category”. Add only the comparison that helps answer a question.',
      },
    ],
  },
  {
    id: 'project-q2',
    part: 'part-4',
    title: 'Question 2: skills trend',
    shortTitle: 'Q2 · Skills trend',
    dek: 'Which skills are gaining or losing ground over time?',
    minutes: 13,
    source: 'Project · Question #2: Skills Trend',
    kind: 'project',
    context: PROJECT_CONTEXT,
    contextLabel: PROJECT_LABEL,
    objectives: [
      'Build a monthly mention-share series for the top skills.',
      'Plot several time series on one chart with a clear legend.',
      'Spot direction without over-claiming from a small sample.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**The question:** is demand for the top skills rising or falling? Counts alone are misleading if the number of postings changes from month to month. A **share of that month’s postings** puts every month on the same scale.',
      },
      { type: 'h', text: 'Plan before code' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Take the five most-mentioned skills from the whole dataset.',
          'For each posting, keep its posting month alongside each exploded skill.',
          'Count postings that mention each skill per month, then divide by all postings in that month.',
          'Plot one line per skill across the 15 months, with markers, a legend, and a light grid.',
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Small numbers per month',
        text: 'With 72 postings across 15 months, each month has only a handful of rows. One posting can move a share by several points. Look for a consistent direction over several months, not a single spike, and say that the sample is small.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Full solution for Q2 — press Run to execute',
        runnable: true,
        code: `import matplotlib.pyplot as plt

exploded = jobs.assign(
    skill=jobs["job_skills"].str.split(";"),
    month=jobs["job_posted_date"].dt.to_period("M").dt.to_timestamp(),
).explode("skill")
exploded["skill"] = exploded["skill"].str.strip()

top5 = exploded["skill"].value_counts().head(5).index.tolist()
postings_by_month = jobs.set_index("job_posted_date").resample("MS").size()
monthly_counts = (
    exploded[exploded["skill"].isin(top5)]
    .groupby(["month", "skill"]).size().unstack(fill_value=0)
    .reindex(index=postings_by_month.index, columns=top5, fill_value=0)
)
monthly_share = monthly_counts.div(postings_by_month, axis=0) * 100

fig, ax = plt.subplots(figsize=(10, 5))
colors = ["#2f6f5e", "#d9643a", "#3f6fa8", "#e6b566", "#7b5ea7"]
for skill, color in zip(top5, colors):
    ax.plot(monthly_share.index, monthly_share[skill].values, marker="o", linewidth=2, color=color, label=skill)

ax.set_title("Which skills are gaining ground?", loc="left", fontsize=15, fontweight="bold")
ax.set_ylabel("Share of monthly postings (%)")
ax.set_xlabel("")
ax.grid(axis="y", alpha=0.25)
ax.spines[["top", "right"]].set_visible(False)
ax.legend(title="Skill", ncol=5, loc="upper center", bbox_to_anchor=(0.5, -0.14), frameon=False)
fig.autofmt_xdate()
plt.tight_layout()
plt.show()

print("Monthly share of postings mentioning each skill (%):")
print(monthly_share.round(1).head(6).to_string())`,
      },
      { type: 'h', text: 'How to read the result' },
      {
        type: 'p',
        text: 'The y-axis is a percentage of that month’s postings, so a line going up means the skill is appearing in a larger share of postings, not just more postings overall. Because the sample is small, write your README answer as a careful observation, such as “SQL remains the most consistently mentioned skill across the sample, while Spark’s share rises in later months.”',
      },
      {
        type: 'list',
        items: [
          '**Five lines is the practical maximum** before colours become hard to tell apart.',
          '**Same unit on every line:** all shares are percentages of monthly postings.',
          '**Legend outside or above the plot** so it does not cover the lines.',
          '**README answer:** name the top skill, one mover, and the small-sample caveat.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Make it yours',
        text: 'Try a three-month rolling average to smooth the noise, or facet the chart into small multiples with one skill per panel. Either choice is a good portfolio upgrade if you explain why you made it.',
      },
    ],
  },
];
