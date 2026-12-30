import type { ChapterDraft } from './types';
import { PROJECT_CONTEXT, PROJECT_LABEL } from './contexts';

export const projectPartB: ChapterDraft[] = [
  {
    id: 'project-q3',
    part: 'part-4',
    title: 'Question 3: salary analysis',
    shortTitle: 'Q3 · Salary analysis',
    dek: 'Do remote roles pay more than on-site roles? Compare medians by role before you answer.',
    minutes: 8,
    source: 'Project · Question #3: Salary Analysis',
    kind: 'project',
    context: PROJECT_CONTEXT,
    contextLabel: PROJECT_LABEL,
    objectives: [
      'Compare median salary across two work settings within each role.',
      'Draw a grouped bar chart from a summary table.',
      'Write a salary insight that does not overstate a small sample.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**The question:** do remote postings pay more than on-site postings? A single overall average can hide the answer, because different roles have different pay and different shares of remote work. Compare **within each role** using the **median**, which is less sensitive to a few extreme salaries.',
      },
      { type: 'h', text: 'Plan before code' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Drop postings with no yearly salary.',
          'Map `job_work_from_home` to the labels `Remote` and `On-site`.',
          'Keep the five roles with the most salary rows, so each group has enough postings to compare.',
          'Group by role and work setting, take the median salary, unstack into a table, and draw grouped bars.',
        ],
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Small overlap, careful claim',
        text: 'Each role has only a handful of remote and on-site rows with salary data. The chart is a starting point for a conversation, not proof of a pay gap. Write “in this sample” and mention the row counts if you show it to someone.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Full solution for Q3 — press Run to execute',
        runnable: true,
        code: `import matplotlib.pyplot as plt

salary_jobs = jobs.dropna(subset=["salary_year_avg"]).copy()
salary_jobs["work_setting"] = salary_jobs["job_work_from_home"].map({True: "Remote", False: "On-site"})

top_roles = salary_jobs["job_title_short"].value_counts().head(5).index
subset = salary_jobs[salary_jobs["job_title_short"].isin(top_roles)]
summary = (
    subset.groupby(["job_title_short", "work_setting"])["salary_year_avg"]
    .median().unstack()
    .reindex(columns=["On-site", "Remote"])
)

fig, ax = plt.subplots(figsize=(9.5, 5))
summary.plot(kind="bar", ax=ax, color=["#2f6f5e", "#d9643a"], width=0.78)
ax.set_title("Median yearly salary: remote vs. on-site", loc="left", fontsize=15, fontweight="bold")
ax.set_ylabel("Median yearly salary (USD)")
ax.set_xlabel("")
ax.tick_params(axis="x", rotation=20)
ax.legend(title="Work setting", frameon=False)
ax.grid(axis="y", alpha=0.2)
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()

print("Median yearly salary by role and work setting:")
print(summary.round(0).to_string())
print()
print("Salary rows per role and work setting:")
print(subset.groupby(["job_title_short", "work_setting"]).size().unstack(fill_value=0))`,
      },
      { type: 'h', text: 'How to read the result' },
      {
        type: 'p',
        text: 'Look for a consistent gap across most roles, not just one. If remote bars are higher for some roles and lower for others, the honest answer is “it depends on the role”. If a bar is missing, no postings in that role and setting disclosed salary — do not draw a zero.',
      },
      {
        type: 'list',
        items: [
          '**Grouped bars** put the two work settings side by side for each role.',
          '**Median, not mean,** makes the comparison more robust to extreme salaries.',
          '**Row counts** printed below the chart show how much data supports each bar.',
          '**README answer:** one sentence with a direction and a caveat, for example “Remote postings do not consistently pay more in this sample; the gap varies by role.”',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Make it yours',
        text: 'Try the same comparison for hourly salaries, or split by country instead of work setting. Keep the chart title as a neutral topic, not a claim, until you have checked the numbers.',
      },
    ],
  },
  {
    id: 'project-q4',
    part: 'part-4',
    title: 'Question 4: optimal skills',
    shortTitle: 'Q4 · Optimal skills',
    dek: 'Which skills sit in the sweet spot: in demand and well paid?',
    minutes: 12,
    source: 'Project · Question #4: Optimal Skills',
    kind: 'project',
    context: PROJECT_CONTEXT,
    contextLabel: PROJECT_LABEL,
    objectives: [
      'Compute demand and median salary for each skill.',
      'Place skills on a demand-versus-pay scatter plot with quadrant guides.',
      'Pick a short list of skills and explain the trade-offs.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**The question:** if you can only learn a few skills next, which ones are mentioned often and associated with higher pay? Demand and pay are different axes. A skill can be rare and highly paid, common and modestly paid, or balanced on both. A scatter plot shows all four corners at once.',
      },
      { type: 'h', text: 'Plan before code' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Keep postings with a yearly salary, split and explode skills, and strip whitespace.',
          'For each skill, compute the number of postings that mention it and the median salary of those postings.',
          'Keep skills mentioned at least 8 times so a single posting does not create a dramatic outlier.',
          'Draw a scatter of postings (x) vs. median salary (y), label points, and add median guide lines to show the four quadrants.',
        ],
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Correlation is not causation',
        text: 'A high median salary for a skill does not mean learning that skill raises your pay by that amount. Skills travel with roles, seniority, and countries. Use the chart to choose what to investigate next, not to promise a salary.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Full solution for Q4 — press Run to execute',
        runnable: true,
        code: `import matplotlib.pyplot as plt

exploded = jobs.dropna(subset=["salary_year_avg"]).copy()
exploded["skill"] = exploded["job_skills"].str.split(";")
exploded = exploded.explode("skill")
exploded["skill"] = exploded["skill"].str.strip()

stats = (
    exploded.groupby("skill")
    .agg(postings=("job_id", "count"), median_salary=("salary_year_avg", "median"))
    .query("postings >= 8")
    .sort_values("median_salary", ascending=False)
)

x_mid = stats["postings"].median()
y_mid = stats["median_salary"].median()

fig, ax = plt.subplots(figsize=(9, 6))
ax.axvline(x_mid, color="#b9c4bc", linestyle="--", linewidth=1)
ax.axhline(y_mid, color="#b9c4bc", linestyle="--", linewidth=1)
ax.scatter(stats["postings"], stats["median_salary"], s=95, color="#2f6f5e", alpha=0.88, edgecolor="white", zorder=3)

for skill, row in stats.iterrows():
    ax.annotate(skill, (row["postings"], row["median_salary"]), xytext=(6, 4), textcoords="offset points", fontsize=8.5)

ax.set_title("Where demand and pay meet", loc="left", fontsize=15, fontweight="bold")
ax.set_xlabel("Number of postings mentioning the skill")
ax.set_ylabel("Median yearly salary (USD)")
ax.text(x_mid, ax.get_ylim()[1], " Higher pay", va="top", fontsize=8.5, color="#5b6b64")
ax.text(ax.get_xlim()[1], y_mid, "Higher demand ", ha="right", va="bottom", fontsize=8.5, color="#5b6b64")
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()

print("Skills with at least 8 mentions, sorted by median salary:")
print(stats.round(0).to_string())`,
      },
      { type: 'h', text: 'How to read the result' },
      {
        type: 'p',
        text: 'The dashed lines split the chart at the median demand and median pay of the skills shown. The **upper-right** corner is the sweet spot: mentioned often and associated with higher median pay. The upper-left is niche and well paid; the lower-right is common but less rewarded; the lower-left is lower on both. Pick two or three upper-right skills and explain why, then name one trade-off.',
      },
      {
        type: 'list',
        items: [
          '**Label every point:** there are only about a dozen skills after the 8-mention filter.',
          '**Same unit on the salary axis:** medians in USD, not mixed with hourly values.',
          '**Quadrant lines:** useful for discussion; remove them if they add confusion.',
          '**README answer:** “The skills in the upper-right quadrant are X, Y, and Z. They are worth exploring first if your goal is both demand and pay.”',
        ],
      },
      {
        type: 'callout',
        tone: 'idea',
        title: 'Now you have a portfolio story',
        text: 'Q1 says what is popular. Q2 says what is changing. Q3 says where pay differs. Q4 says which skills combine both. Together, those four answers show that you can clean data, compute summaries, visualize results, and write a careful conclusion.',
      },
    ],
  },
  {
    id: 'share-your-work',
    part: 'part-4',
    title: 'Share your work',
    shortTitle: 'Share your work',
    dek: 'Publish the repo, write a README that reads in two minutes, and tell the story on LinkedIn.',
    minutes: 8,
    source: 'Project · Share on GitHub; Bonus: Full Job Dataset; Share on LinkedIn',
    kind: 'project',
    objectives: [
      'Push the finished project to GitHub.',
      'Write a README with findings and charts.',
      'Share a short, honest summary on LinkedIn.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A project that only lives on your laptop cannot help you. Publishing it takes ten minutes: clean the folder, commit the work, push it to GitHub, and write a README a busy reader can understand.',
      },
      { type: 'h', text: 'Final push' },
      {
        type: 'code',
        lang: 'bash',
        caption: 'From your project folder',
        code: `git status
git add README.md requirements.txt notebooks/ charts/
git commit -m "Add capstone analysis, charts, and README"
git push`,
      },
      { type: 'h', text: 'README template' },
      {
        type: 'code',
        lang: 'markdown',
        caption: 'README.md',
        code: `# Job Market Skills Analysis

A short analysis of 72 data-job postings: which skills are in demand, how demand is changing, and how pay varies by role and work setting.

![Top skills chart](charts/01_skill_demand.png)

## Data
- Source: teaching sample bundled with the Python Fieldbook (synthetic, 72 rows).
- One row per posting. Salaries are missing for 6 postings.
- Limits: small sample, not representative of the whole market.

## Method
Cleaned dates and booleans with pandas, exploded semicolon-separated skills,
and compared counts, median salaries, and monthly shares.

## Findings
1. **Skill demand:** Python and SQL appear in the largest share of postings.
2. **Skills trend:** [your sentence about which skill rises or falls].
3. **Salary analysis:** remote pay is not consistently higher; it varies by role.
4. **Optimal skills:** [two or three skills in the upper-right of the scatter plot].

## Run it
pip install -r requirements.txt
Open notebooks/job_market_analysis.ipynb and run all cells.`,
      },
      { type: 'h', text: 'A LinkedIn post that sounds like you' },
      {
        type: 'code',
        lang: 'text',
        caption: 'Edit the bracketed parts and add your own voice',
        code: `I finished a small data project in Python: I analyzed 72 job postings to see which skills are in demand, how that demand changed over time, and whether remote roles pay more.

What I practised:
• Cleaning dates, booleans, and missing salaries with pandas
• Reshaping skill lists with split + explode
• Building charts with matplotlib and seaborn
• Writing findings that stay honest about a small sample

Code and charts: [GitHub link]

Feedback welcome — especially on how to make the analysis clearer.`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Share the chart, not just the link',
        text: 'Attach one chart image to the post. People are more likely to click when they can already see something interesting. Use your best chart, not all four.',
      },
      { type: 'h', text: 'Bonus: use a bigger dataset' },
      {
        type: 'p',
        text: 'The course outline includes a bonus full job dataset for 2023 onward. When you are ready, download a full dataset (or collect public postings through an API you are allowed to use), put it in `data/`, and rerun the same four questions. Keep the same code structure. Update the README to describe the new source, row count, and limits.',
      },
      {
        type: 'list',
        items: [
          'Check the dataset license before you publish a copy.',
          'If the file is large, commit a short description and a download script instead of the raw data.',
          'Expect new cleaning problems: different column names, date formats, currency, and duplicates.',
          'Add a `random_state` wherever you sample, and record package versions in `requirements.txt`.',
        ],
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Bonus dataset: keep it honest',
        text: 'A bigger dataset is not automatically a better project. A clear question, clean code, and a careful caveat beat a million rows and a confusing dashboard every time.',
      },
    ],
  },
  {
    id: 'wrap-up',
    part: 'part-4',
    title: 'Wrap-up: what you can do now',
    shortTitle: 'Course wrap-up',
    dek: 'Look back at the path, check your skills, and choose the next thing to build.',
    minutes: 4,
    source: 'Course Wrap-Up; End of Course Survey',
    kind: 'wrap',
    objectives: [
      'Summarize the skills you practised across the book.',
      'Identify one next project and one habit to keep.',
      'Complete a short end-of-course check.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'You started with a variable and a print statement. You finish with a reproducible analysis, four charts, a README, and a project on GitHub. That is the same path a working data engineer follows on a much larger scale: start with raw data, make careful choices, show the result, explain the limits.',
      },
      { type: 'h', text: 'Your toolkit' },
      {
        type: 'table',
        headers: ['Area', 'What you can do'],
        rows: [
          ['Python core', 'Store and transform values; use lists, dictionaries, sets, and tuples; write conditions, loops, comprehensions, functions, modules, and simple classes'],
          ['pandas basics', 'Load CSVs, inspect shape and missing values, filter, sort, derive columns, parse dates, and summarize groups'],
          ['pandas advanced', 'Select with `.loc`/`.iloc`, pivot, manage indexes, merge, concatenate, export, apply functions, and explode lists'],
          ['Visualization', 'Choose a chart, label it, build subplots, style it, and use matplotlib with pandas and seaborn'],
          ['Project craft', 'Ask a focused question, write reproducible code, save outputs, document limits, and publish with Git and GitHub'],
        ],
      },
      { type: 'h', text: 'End-of-course check' },
      {
        type: 'p',
        text: 'The original course ends with a survey. Here is a five-question version you can answer for yourself in a notebook or on paper:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Which chapter changed how you think about data? Write two sentences about why.',
          'Which lab took you the most attempts? Redo it once from a blank editor.',
          'Explain `==` vs. `is`, and `.loc` vs. `.iloc`, in your own words.',
          'Open your capstone README. Can a reader understand your main finding in the first five lines?',
          'What is one question you still have? Put it at the top of your next notebook.',
        ],
      },
      { type: 'h', text: 'Where to go next' },
      {
        type: 'table',
        headers: ['Direction', 'First step'],
        rows: [
          ['Stronger pandas', 'Recreate the capstone with a larger public dataset and add a data-quality section'],
          ['SQL for data engineering', 'Learn `SELECT`, `JOIN`, `GROUP BY`, window functions, then query a warehouse or DuckDB'],
          ['Orchestration', 'Split the capstone into small functions and run them in order with a simple script or Airflow DAG'],
          ['Software habits', 'Add a few `pytest` tests for your cleaning functions and a `Makefile` or task runner'],
          ['Sharing results', 'Turn one finding into a one-page report, dashboard, or short talk'],
        ],
      },
      {
        type: 'callout',
        tone: 'idea',
        title: 'Keep one habit',
        text: 'The most useful habit from this book is simple: after every analysis, write the one-sentence answer and the one-sentence caveat. If you can do that, your code has a purpose and your reader trusts you.',
      },
      {
        type: 'quote',
        text: 'You do not need to know everything about Python to do useful work with it. You need a clear question, a small set of reliable tools, and the habit of checking your answer.',
      },
      {
        type: 'p',
        text: 'Thank you for reading. Now open a blank notebook, pick a dataset you care about, and ask a question small enough to answer this week.',
      },
    ],
  },
];
