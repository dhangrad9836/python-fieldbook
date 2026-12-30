import type { ChapterDraft } from './types';

export const frontChapters: ChapterDraft[] = [
  {
    id: 'about',
    part: 'part-0',
    title: 'About this fieldbook',
    shortTitle: 'About this book',
    dek: 'A practical, plain-language path from your first variable to a job-market analysis you can put on GitHub.',
    minutes: 4,
    source: 'Course intro · About Course',
    kind: 'intro',
    objectives: [
      'See how the book is organized and why it is built around practice.',
      'Understand who the book is for and what you will make.',
      'Know how to get help when a concept feels sticky.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Most Python courses show you a language. This fieldbook shows you a **job**. Every idea is attached to a small, real task: storing a salary, cleaning a column of dates, joining two tables, or drawing a chart that answers a question.',
      },
      {
        type: 'p',
        text: 'The book follows the outline of Luke Barousse’s *Python for Data Analytics* course, adapted for people who want to work with data — especially data engineers, analytics engineers, and analysts who write code. The lessons, labs, dataset, and walkthroughs here are original.',
      },
      {
        type: 'quote',
        text: 'You do not learn Python by reading about Python. You learn it by making a machine do something useful, then asking why it worked.',
      },
      { type: 'h', text: 'Who this book is for' },
      {
        type: 'list',
        items: [
          '**Complete beginners** who want a guided path with no hand-waving.',
          '**Spreadsheet users** who are ready to automate cleaning and reporting.',
          '**Aspiring data engineers** who want Python, pandas, and a portfolio project.',
          '**Returning learners** who need a clear reference and short, focused practice.',
        ],
      },
      { type: 'h', text: 'What you will make' },
      {
        type: 'p',
        text: 'You finish with a capstone project built on a 72-row job postings dataset. You will answer four questions about skill demand, skill trends, salary, and the best skills to learn. Each answer gets a chart, a short written insight, and a place in your GitHub portfolio.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Part 1 — Foundations.** Variables, types, strings, collections, conditions, loops, functions, modules, and classes.',
          '**Part 2 — Working with data.** Load, inspect, clean, and analyze tables with pandas. Then plot them with matplotlib.',
          '**Part 3 — Advanced workflows.** Select with `.loc` and `.iloc`, pivot, merge, concatenate, export, explode, and style charts with matplotlib and seaborn.',
          '**Part 4 — Capstone.** Turn the analysis into a project with a README, clear charts, and a short story.',
        ],
      },
      { type: 'h', text: 'How each chapter works' },
      {
        type: 'table',
        headers: ['Section', 'What you do', 'Why it helps'],
        rows: [
          ['Lesson', 'Read a short explanation with worked examples.', 'You build a mental model before typing.'],
          ['Practice lab', 'Write code, press Run, then Check answer.', 'You get feedback while the idea is fresh.'],
          ['Walkthrough', 'Compare your approach with a step-by-step solution.', 'You learn how an experienced developer thinks.'],
          ['Capstone', 'Combine skills to answer a larger question.', 'You practice the work, not just the syntax.'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'A note on pacing',
        text: 'One chapter per sitting is enough. If a lab takes ten minutes, that is normal. Struggle is part of the method — but so is opening the hint after a real attempt.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Where the outline comes from',
        text: 'The chapter sequence and problem numbers map to the supplied course outline. The labels are kept so you can move between this book and the original course videos with ease.',
      },
    ],
  },
  {
    id: 'what-is-python',
    part: 'part-0',
    title: 'What is Python?',
    shortTitle: 'What is Python?',
    dek: 'A readable language with a huge toolbox — and a natural fit for moving, cleaning, and explaining data.',
    minutes: 6,
    source: 'Course intro · What is Python?',
    kind: 'intro',
    objectives: [
      'Explain what Python is in plain words.',
      'Describe where Python fits in a data engineering stack.',
      'Recognize why readability makes Python useful for teams.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Python is a **programming language**: a way to give a computer precise instructions. You write text in a file, a program called an *interpreter* reads it, and the computer carries out each step.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'hello_pipeline.py',
        code: 'pipeline = "daily_job_postings"\nrows_loaded = 72\nprint(f"{pipeline}: {rows_loaded} rows loaded")',
      },
      {
        type: 'p',
        text: 'That is a complete Python program. There is no boilerplate, no semicolon, and no ceremony. Python was designed to read a little like English, which is why teams use it to share ideas as well as instructions.',
      },
      { type: 'h', text: 'Why Python for data work?' },
      {
        type: 'list',
        items: [
          '**Readable by default.** Clear names and indentation make data logic easier to review.',
          '**A library for every step.** pandas for tables, matplotlib and seaborn for charts, Airflow for scheduling, FastAPI for services.',
          '**A glue language.** Python connects a database, an API, a CSV file, and a warehouse without asking them to speak the same language.',
          '**One language, many roles.** Analysts, scientists, and engineers can share notebooks, scripts, and tests.',
        ],
      },
      { type: 'h', text: 'Where Python sits in a data stack' },
      {
        type: 'table',
        headers: ['Layer', 'What happens there', 'Common Python tools'],
        rows: [
          ['Ingest', 'Copy data from APIs, files, or queues.', 'requests, boto3, Kafka clients'],
          ['Store', 'Keep data in a warehouse, lake, or database.', 'SQLAlchemy, Snowflake, BigQuery clients'],
          ['Transform', 'Clean, join, and reshape data.', 'pandas, Polars, PySpark, dbt (SQL)'],
          ['Orchestrate', 'Run steps in order, on time, with retries.', 'Airflow, Dagster, Prefect'],
          ['Serve', 'Share results as dashboards, files, or APIs.', 'FastAPI, Streamlit, matplotlib'],
        ],
      },
      {
        type: 'callout',
        tone: 'idea',
        title: 'Data engineering is mostly small, clear steps',
        text: 'A pipeline looks impressive from far away. Up close, it is a chain of ordinary operations: read, filter, rename, join, check, write. Python is a good language for making each step obvious.',
      },
      { type: 'h', text: 'A pipeline in one short program' },
      {
        type: 'p',
        text: 'Here is a preview of the shape of nearly every lab in this book. A list holds raw postings, a loop keeps the remote ones, and a second loop prints a small report.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A first look at filtering data',
        code: `postings = [
    {"title": "Data Engineer", "remote": True, "salary": 125000},
    {"title": "Data Analyst", "remote": False, "salary": 85000},
    {"title": "Analytics Engineer", "remote": True, "salary": 110000},
]

remote_postings = [job for job in postings if job["remote"]]

for job in remote_postings:
    print(f"{job['title']}: \${job['salary']:,}")`,
      },
      {
        type: 'p',
        text: 'Do not worry about the syntax yet. Notice the intent: keep the remote jobs, then print a readable line for each one. That is the skill we are building — expressing data operations clearly.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'You do not need to memorize everything',
        text: 'Even experienced developers look up method names every week. What matters is knowing what operation you need and how to check that it did the right thing.',
      },
    ],
  },
  {
    id: 'how-to-use',
    part: 'part-0',
    title: 'How to use this fieldbook',
    shortTitle: 'How to use this book',
    dek: 'Read, try, check, and reflect. A short guide to the labs, notebooks, and progress tracking.',
    minutes: 5,
    source: 'Course intro · Intro to Course; Problem & Notebook Notes',
    kind: 'setup',
    objectives: [
      'Move through a chapter in the order that produces the most learning.',
      'Use the browser labs and save your progress.',
      'Set up notebook habits that keep experiments reproducible.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Each chapter has three layers: a **lesson** that explains the idea, **labs** that ask you to apply it, and a **walkthrough** you can open after a real attempt. The sequence is designed to make you think before it shows you the answer.',
      },
      { type: 'h', text: 'A good rhythm for one chapter' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Read the objectives. They tell you what “done” looks like.',
          'Read the lesson and trace every code example by hand.',
          'Open the first lab. Write your best attempt, then press **Run code**.',
          'Press **Check answer**. If it fails, read the error, then take one hint.',
          'Open the walkthrough. Compare your reasoning with the steps, not just the final code.',
          'Mark the chapter complete when you can explain the main idea without looking.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'The labs run Python in your browser',
        text: 'No install is needed. The first time you press Run, the page downloads the Python runtime and any libraries the lab uses. This can take several seconds. Later runs are much faster. Your progress is stored only in this browser.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Do not copy the solution too early',
        text: 'If you are stuck, write what you already know in the editor and run it. Errors are data. A failed attempt tells you which piece to learn next.',
      },
      { type: 'h', text: 'Notebook habits worth building now' },
      {
        type: 'p',
        text: 'A Jupyter notebook is a list of cells. You run a cell, see its output underneath, and move on. That quick feedback loop is perfect for exploring data, but it can also hide mistakes if cells run out of order.',
      },
      {
        type: 'list',
        items: [
          '**One idea per cell.** Load data in one cell, filter in the next, plot in the next.',
          '**Use Markdown headings.** A notebook should read like a short report, not a scratchpad.',
          '**Run top to bottom before sharing.** “Restart kernel and run all cells” catches hidden state.',
          '**Never edit raw data by hand.** Load the original file, then create a cleaned copy.',
          '**Name files in order.** `01_variables.ipynb`, `02_cleaning.ipynb` sorts naturally.',
        ],
      },
      {
        type: 'code',
        lang: 'text',
        caption: 'A simple notebook structure copied from a real project',
        code: `# 01 · Load data
# 02 · Inspect shape, types, and missing values
# 03 · Clean dates, salaries, and booleans
# 04 · Explore one question at a time
# 05 · Write the findings in plain words`,
      },
      { type: 'h', text: 'Notebook, script, or browser lab?' },
      {
        type: 'table',
        headers: ['Place', 'Best for', 'Watch out for'],
        rows: [
          ['Browser lab', 'Short practice with instant feedback.', 'It resets on refresh and cannot use your local files.'],
          ['Jupyter notebook', 'Exploration, charts, and sharing an analysis.', 'Hidden state if cells are run out of order.'],
          ['Python script', 'Repeatable jobs, tests, and production code.', 'You need to run and debug it from a terminal.'],
        ],
      },
      {
        type: 'p',
        text: 'Part 3 includes a complete local setup guide with Anaconda, VS Code, and virtual environments. You do not need it to finish the book, but it is there when you want to build outside the browser.',
      },
    ],
  },
  {
    id: 'getting-started',
    part: 'part-0',
    title: 'Getting started',
    shortTitle: 'Getting started',
    dek: 'How Python runs your code, what a notebook cell does, and the four errors you will meet first.',
    minutes: 10,
    source: 'Basics · Getting Started; Problem & Notebook Notes',
    kind: 'setup',
    objectives: [
      'Run a first Python program in the browser and in a notebook.',
      'Explain the difference between an expression and a statement.',
      'Recognize and fix the four most common beginner errors.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Python code can run in three places: a **notebook**, a **script**, or an **interactive shell**. The browser labs in this book behave like a small notebook cell: you write code, run it, and see the output.',
      },
      { type: 'h', text: 'Your first line of Python' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Every fieldbook starts here',
        code: 'print("Job postings: 72")',
      },
      {
        type: 'p',
        text: '`print` is a **function**. The text inside the quotes is its **argument**. Python shows the argument in the output and moves to the next line.',
      },
      {
        type: 'p',
        text: 'If you install Python on your own computer, you can run a file from a terminal. The command is usually `python` on Windows and `python3` on macOS or Linux.',
      },
      {
        type: 'code',
        lang: 'bash',
        caption: 'Terminal',
        code: `python --version
python hello.py
pip install pandas`,
      },
      { type: 'h', text: 'A tiny program with variables' },
      {
        type: 'code',
        lang: 'python',
        caption: 'first_program.py',
        code: `job_title = "Data Engineer"
salary = 125000
is_remote = True

print(f"{job_title}: \${salary:,} per year")
print(f"Remote role: {is_remote}")`,
      },
      {
        type: 'p',
        text: 'The output is two lines. The first uses an **f-string**, which inserts the value of a variable into text. The second prints a **boolean** value: either `True` or `False`.',
      },
      { type: 'h', text: 'What is a notebook cell?' },
      {
        type: 'p',
        text: 'A notebook is made of cells. A **code cell** holds Python and shows its output below. A **Markdown cell** holds headings, notes, and links. The Python process that runs the cells is called the **kernel**.',
      },
      {
        type: 'list',
        items: [
          'Press **Shift + Enter** to run the current cell and move to the next one.',
          'Use **Restart kernel and run all cells** before you share a notebook.',
          'If a cell seems to use an old value, rerun the cell that creates the variable.',
          'Keep imports at the top so the notebook shows its dependencies.',
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Order matters more than you think',
        text: 'If you define `salary = 100000`, run a cell that uses it, then change it to `salary = 120000` without rerunning the next cell, the output can be stale. When in doubt, restart and run all.',
      },
      { type: 'h', text: 'The first four errors you will meet' },
      {
        type: 'table',
        headers: ['Error', 'What it usually means', 'How to fix it'],
        rows: [
          ['SyntaxError', 'Python cannot parse the line.', 'Look at the line above: check quotes, brackets, and colons.'],
          ['NameError', 'You used a name that does not exist yet.', 'Check the spelling and make sure the variable was created first.'],
          ['TypeError', 'An operation got the wrong kind of value.', 'Convert the value, for example `int("128")` or `float("55.5")`.'],
          ['IndentationError', 'Spaces at the start of a line are uneven.', 'Use four spaces for each block and do not mix tabs and spaces.'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Read the last line of the error first',
        text: 'A traceback looks long, but the final line names the problem. Start there, then work upward to find the line in your code.',
      },
      {
        type: 'p',
        text: 'That is everything you need to begin. The next chapter gives you a variable, and you will use it immediately.',
      },
    ],
  },
];
