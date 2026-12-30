import type { ChapterDraft } from './types';
import { DATASET_CONTEXT, DATASET_LABEL, DUPLICATE_CONTEXT } from './contexts';

export const advancedA: ChapterDraft[] = [
  {
    id: 'advanced-setup',
    part: 'part-3',
    title: 'Local setup: Anaconda, VS Code & virtual environments',
    shortTitle: 'Local setup',
    dek: 'Everything you need to take the book off the browser and into your own projects.',
    minutes: 16,
    source: 'Advanced Intro · Python Install (Anaconda), Additional Anaconda Setup, VS Code Install, Virtual Environments',
    kind: 'setup',
    objectives: [
      'Create an isolated Python environment for a project.',
      'Install pandas, matplotlib, seaborn, and Jupyter.',
      'Open and run a notebook in VS Code with the right kernel.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'The browser labs need no setup. When you want to work with your own files, though, you need Python on your machine. This chapter shows the shortest reliable path. You can use **Anaconda** or the lighter **venv + pip** route. Pick one; they solve the same problem.',
      },
      { type: 'h', text: 'Option A: Anaconda or Miniconda' },
      {
        type: 'p',
        text: 'Anaconda bundles Python, Jupyter, and many data libraries. Miniconda is a smaller installer that gives you the `conda` command without the extra apps. On Windows, use the Anaconda Prompt after installing.',
      },
      {
        type: 'code',
        lang: 'bash',
        caption: 'Create and activate a conda environment',
        code: `conda create -n fieldbook python=3.12 -y
conda activate fieldbook
conda install pandas matplotlib seaborn jupyter openpyxl -y`,
      },
      { type: 'h', text: 'Option B: Python venv + pip' },
      {
        type: 'p',
        text: 'Every recent Python installer includes `venv`. From your project folder, create a `.venv` folder, activate it, and install packages. Activation makes that folder’s Python and pip the ones your terminal uses.',
      },
      {
        type: 'code',
        lang: 'bash',
        caption: 'macOS / Linux (use the Windows lines on Windows)',
        code: `python3 -m venv .venv
source .venv/bin/activate

# Windows PowerShell:
# .venv\\Scripts\\Activate.ps1
# Windows Command Prompt:
# .venv\\Scripts\\activate.bat

pip install pandas matplotlib seaborn jupyter openpyxl
pip freeze > requirements.txt`,
      },
      {
        type: 'code',
        lang: 'bash',
        caption: 'Check that the environment is active',
        code: `which python        # macOS / Linux
where python        # Windows
python --version
pip list`,
      },
      { type: 'h', text: 'VS Code in four steps' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Install Visual Studio Code, then open your project folder with **File → Open Folder**.',
          'Install the **Python** extension and the **Jupyter** extension from the Extensions panel.',
          'Create a file named `analysis.ipynb` or open a `.py` file.',
          'Click the kernel picker in the top-right corner and choose your `.venv` or `fieldbook` environment.',
        ],
      },
      {
        type: 'table',
        headers: ['Tool', 'Job'],
        rows: [
          ['Python interpreter', 'Runs your code'],
          ['Virtual environment', 'Keeps one project’s packages separate from every other project'],
          ['pip or conda', 'Installs packages into the active environment'],
          ['VS Code + Jupyter', 'Edits notebooks and scripts, and displays outputs'],
          ['requirements.txt', 'Records package versions so the project can be rebuilt'],
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Never commit `.venv` to Git',
        text: 'Environment folders are large and machine-specific. Add `.venv/`, `__pycache__/`, and `.ipynb_checkpoints/` to `.gitignore`, and commit `requirements.txt` instead.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'One project, one environment',
        text: 'If two projects need different pandas versions, separate environments keep both working. If a package seems missing, first check which Python interpreter your terminal or notebook is using.',
      },
    ],
  },
  {
    id: 'accessing-data',
    part: 'part-3',
    title: 'pandas: accessing data',
    shortTitle: 'Accessing data',
    dek: 'Choose rows and columns with precision using `.iloc`, `.loc`, boolean masks, and date filters.',
    minutes: 8,
    source: 'Advanced · 2.1 Pandas Accessing Data',
    objectives: [
      'Select rows and columns by position with `.iloc`.',
      'Select rows and columns by label with `.loc`.',
      'Filter by text, boolean columns, and dates.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'There are two ways to address rows in pandas. **`.iloc`** uses integer positions, like a list: `0` is the first row. **`.loc`** uses index labels. In a brand-new DataFrame those labels happen to be `0, 1, 2, ...`, so the two look the same — until you filter or set an index.',
      },
      {
        type: 'table',
        headers: ['Task', 'Use', 'Example'],
        rows: [
          ['First five rows by position', '`.iloc`', '`jobs.iloc[:5]`'],
          ['Rows 10–15 by label', '`.loc`', '`jobs.loc[10:15]`'],
          ['Two columns by name', '`[]` or `.loc`', '`jobs[["job_title", "job_country"]]`'],
          ['Rows 10–15 and two columns', '`.loc`', '`jobs.loc[10:15, ["job_title", "salary_year_avg"]]`'],
          ['Filter by a condition', 'boolean mask', '`jobs.loc[jobs["job_country"] == "United States"]`'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        code: `print(jobs.iloc[0])                  # first row, first column on the left
print(jobs.iloc[:3, :2])              # first 3 rows, first 2 columns
print(jobs.loc[10:12, "job_title"])   # labels 10, 11, 12 (both ends included)
print(jobs.loc[jobs["job_title"] == "Data Engineer", ["job_title", "job_country"]])`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Slicing includes the stop label in `.loc`',
        text: '`.iloc[10:15]` stops before position 15. `.loc[10:15]` includes label 15. This difference is a common source of off-by-one rows.',
      },
      { type: 'h', text: 'Filtering by dates and combining conditions' },
      {
        type: 'code',
        lang: 'python',
        code: `recent = jobs.loc[jobs["job_posted_date"] >= "2024-01-01"]
print(len(recent))

remote_us = jobs.loc[(jobs["job_country"] == "United States") & jobs["job_work_from_home"]]
print(len(remote_us))

# The query method is an alternative that reads like a sentence
high_pay = jobs.query("salary_year_avg >= 150000 and job_work_from_home")
print(high_pay[["job_title", "salary_year_avg"]].head())`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Prefer `.loc` when assigning',
        text: 'To change values safely, use one `.loc` call: `jobs.loc[mask, "column"] = value`. Chained indexing such as `jobs[mask]["column"] = value` may edit a temporary copy and leave you confused.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.1.1',
        title: 'Select First 5 Rows with .iloc()',
        level: 1,
        prompt: 'Use `.iloc` to take the first five rows, then print only their `job_title` and `job_country` columns without the index.',
        starter: '# jobs is already loaded\nfirst_five = ...\nprint(...)\n',
        hints: ['`jobs.iloc[:5]` selects the first five rows.', 'Select the two columns with `[["job_title", "job_country"]]`.', 'Print with `.to_string(index=False)`.'],
        solution: 'first_five = jobs.iloc[:5]\nprint(first_five[["job_title", "job_country"]].to_string(index=False))',
        steps: ['`iloc[:5]` starts at position 0 and stops before 5.', 'Column brackets keep two named columns.', '`to_string(index=False)` prints clean rows.'],
      },
      {
        id: '2.1.2',
        title: 'Get Rows and Columns with .loc()',
        level: 2,
        prompt: 'Use a single `.loc` call to select index labels `10` through `15` (inclusive) and the columns `job_title` and `salary_year_avg`. Print the result.',
        starter: '# jobs is already loaded\nprint(jobs.loc[...])\n',
        hints: ['Row slice first, then column list: `10:15` and `["job_title", "salary_year_avg"]`.', 'Separate rows and columns with a comma.'],
        solution: 'print(jobs.loc[10:15, ["job_title", "salary_year_avg"]])',
        steps: ['`.loc` uses labels, so `10:15` includes both endpoints.', 'The list after the comma selects two columns.', 'Printing shows a small DataFrame with original row labels.'],
      },
      {
        id: '2.1.3',
        title: 'First 15 Rows in US',
        level: 2,
        prompt: 'Filter to `job_country == "United States"`, select the `job_title` column, and print the first 15 titles as a list.',
        starter: '# jobs is already loaded\nus_titles = ...\nprint(...)\n',
        hints: ['`jobs.loc[jobs["job_country"] == "United States", "job_title"]` returns a Series.', 'Use `.head(15).tolist()`.'],
        solution: 'us_titles = jobs.loc[jobs["job_country"] == "United States", "job_title"]\nprint(us_titles.head(15).tolist())',
        steps: ['The boolean mask keeps only US rows.', 'The second argument to `.loc` picks one column.', '`.head(15).tolist()` returns up to 15 titles.'],
      },
      {
        id: '2.1.4',
        title: 'Filter by Date',
        level: 3,
        prompt: 'Filter to postings on or after `2024-01-01`. Print the number of matching rows, then the sorted list of unique job countries in those rows.',
        starter: '# jobs is already loaded\nrecent = ...\nprint(...)\nprint(...)\n',
        hints: ['Compare the datetime column with `">= \'2024-01-01\'"`.', 'Use `len(recent)` for the count.', 'Use `sorted(recent["job_country"].unique().tolist())` for the countries.'],
        solution: 'recent = jobs.loc[jobs["job_posted_date"] >= "2024-01-01"]\nprint(len(recent))\nprint(sorted(recent["job_country"].unique().tolist()))',
        steps: ['pandas can compare a datetime Series with an ISO date string.', '`len(recent)` counts the matching rows.', '`.unique()` removes duplicates; `sorted(...tolist())` gives a clean alphabetical list.'],
      },
    ],
  },
  {
    id: 'data-cleaning-advanced',
    part: 'part-3',
    title: 'pandas: data cleaning',
    shortTitle: 'Data cleaning',
    dek: 'Handle missing values and duplicates with intent, and record why you chose each fix.',
    minutes: 7,
    source: 'Advanced · 2.2 Pandas Data Cleaning',
    objectives: [
      'Drop rows with any missing value or only selected columns.',
      'Find and remove duplicate rows.',
      'Fill missing values with a defensible summary statistic.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Missing data is normal. The question is not “how do I make the warning go away?” but “what does a missing value mean here?” A missing salary could mean the employer did not disclose it — not that the salary is zero.',
      },
      {
        type: 'table',
        headers: ['Tool', 'Code', 'Use when'],
        rows: [
          ['Drop any missing row', '`jobs.dropna()`', 'Missingness is rare and any gap makes the row unusable'],
          ['Drop selected columns', '`jobs.dropna(subset=["salary_year_avg"])`', 'Only the gaps that matter for this question'],
          ['Fill with a value', '`jobs["col"].fillna(value)`', 'A neutral replacement makes sense, such as a median'],
          ['Find duplicates', '`jobs.duplicated(subset=["job_id"])`', 'Checking whether a key repeats'],
          ['Remove duplicates', '`jobs.drop_duplicates(subset=["job_id"])`', 'Keeping one row per key'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Filling a missing median, and checking duplicates',
        code: `median_salary = jobs["salary_year_avg"].median()
jobs["salary_year_avg"] = jobs["salary_year_avg"].fillna(median_salary)
print(jobs["salary_year_avg"].isna().sum())  # 0

print(jobs.duplicated(subset=["job_id"]).sum())  # how many repeat
clean = jobs.drop_duplicates(subset=["job_id"])
print(clean.shape)`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Filling can hide a difference',
        text: 'Replacing every missing salary with the overall median makes those rows look like typical postings. Prefer a group median when roles differ a lot, and always report how many values you filled.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Keep the original',
        text: 'Assign cleaned results to a new variable or save a new file. Do not overwrite `data/jobs.csv`. If you need to undo a cleaning choice, the raw rows must still exist.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.2.1',
        title: 'Remove Rows with Missing Values',
        level: 1,
        prompt: 'Use `dropna()` to remove rows with any missing value. Print how many rows remain, then how many were removed.',
        starter: '# jobs is already loaded\nclean = ...\nprint(...)\nprint(...)\n',
        hints: ['`clean = jobs.dropna()` removes every row with at least one missing cell.', 'Print `len(clean)` first, then `len(jobs) - len(clean)`.'],
        solution: 'clean = jobs.dropna()\nprint(len(clean))\nprint(len(jobs) - len(clean))',
        steps: ['Only the rows with complete data stay.', 'The difference from the original 72 rows is the number removed.'],
      },
      {
        id: '2.2.2',
        title: 'Remove Duplicate Rows',
        level: 2,
        prompt: 'The lab data has three duplicate postings added. Print the number of duplicate `job_id` rows, remove duplicates by `job_id`, and print the number of rows left.',
        starter: '# jobs is already loaded with duplicates\nprint(int(jobs.duplicated(subset=["job_id"]).sum()))\nclean = ...\nprint(len(clean))\n',
        hints: ['`jobs.drop_duplicates(subset=["job_id"])` keeps the first occurrence of each ID.', '`duplicated(...).sum()` counts rows whose ID has already appeared.'],
        solution: 'print(int(jobs.duplicated(subset=["job_id"]).sum()))\nclean = jobs.drop_duplicates(subset=["job_id"])\nprint(len(clean))',
        steps: ['`duplicated(subset=["job_id"])` marks the second and later copies.', '`drop_duplicates` keeps only the first copy of each ID.', 'The cleaned table is back to 72 unique postings.'],
        context: DUPLICATE_CONTEXT,
        contextLabel: 'Loads 72 postings, then appends duplicates of the first three rows.',
      },
      {
        id: '2.2.3',
        title: 'Fill Missing Values in Column',
        level: 2,
        prompt: 'Fill missing `salary_year_avg` values with the column median. Print the median rounded to two decimals, then print the number of missing salaries left (as an integer).',
        starter: '# jobs is already loaded\nmedian_salary = ...\njobs["salary_year_avg"] = ...\nprint(...)\nprint(...)\n',
        hints: ['Calculate `jobs["salary_year_avg"].median()` first.', '`fillna(median_salary)` replaces every missing salary.', 'Use `round(median_salary, 2)` and `int(jobs["salary_year_avg"].isna().sum())`.'],
        solution: 'median_salary = jobs["salary_year_avg"].median()\njobs["salary_year_avg"] = jobs["salary_year_avg"].fillna(median_salary)\nprint(round(median_salary, 2))\nprint(int(jobs["salary_year_avg"].isna().sum()))',
        steps: ['Compute the median from the non-missing salaries.', '`fillna` replaces the missing entries with that single value.', 'The missing count is now `0`.'],
      },
    ],
  },
  {
    id: 'data-management',
    part: 'part-3',
    title: 'pandas: data management',
    shortTitle: 'Data management',
    dek: 'Sample, filter, and fill by group. Small decisions that keep a dataset honest and reproducible.',
    minutes: 7,
    source: 'Advanced · 2.3 Pandas Data Management',
    objectives: [
      'Drop missing values only in the columns that matter.',
      'Take a reproducible random sample.',
      'Fill missing values with a median calculated per group.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Data management is the quiet work between loading and analyzing: choosing which rows to keep, how to sample them, and how to handle gaps. A few careful choices make everything downstream easier to defend.',
      },
      { type: 'h', text: 'Random samples need a seed' },
      {
        type: 'p',
        text: '`sample()` returns random rows. Without a seed, you get different rows every run, which makes results hard to compare or debug. `random_state=42` makes the sample repeatable.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Reproducible sample, and filling within each group',
        code: `sample = jobs.sample(n=5, random_state=42)
print(sample[["job_title", "job_country"]])

# Fill each role's missing salary with that role's own median
jobs["salary_year_avg"] = (
    jobs.groupby("job_title_short")["salary_year_avg"]
    .transform(lambda s: s.fillna(s.median()))
)`,
      },
      {
        type: 'p',
        text: '`groupby(...).transform(...)` returns a Series with the same length and index as the original table. That makes it perfect for filling gaps inside each group: every row gets a value calculated from its own group, not from the whole dataset.',
      },
      {
        type: 'table',
        headers: ['Method', 'Use it to'],
        rows: [
          ['`dropna(subset=[...])`', 'Remove rows missing only the columns needed for the analysis'],
          ['`sample(n=..., random_state=...)`', 'Take a repeatable subset for a quick check'],
          ['`nlargest(n, col)` / `nsmallest(n, col)`', 'Get the top or bottom rows by a column'],
          ['`copy()`', 'Make an independent table before adding columns'],
          ['`isna().sum()`', 'Check whether any gaps remain'],
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Avoid `inplace=True` in long chains',
        text: 'Methods such as `fillna` can modify a DataFrame in place, but it makes code harder to read and debug. Prefer `jobs["col"] = jobs["col"].fillna(...)`, which states exactly what changes.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.3.1',
        title: 'Drop Missing Values',
        level: 1,
        prompt: 'Drop rows where `salary_year_avg` is missing, using `subset`. Print the number of rows that remain.',
        starter: '# jobs is already loaded\nprint(...)\n',
        hints: ['`jobs.dropna(subset=["salary_year_avg"])` returns the remaining rows.', 'Wrap it in `len(...)` and print.'],
        solution: 'print(len(jobs.dropna(subset=["salary_year_avg"])))',
        steps: ['`subset` limits the missing-value check to salary only.', '`len` counts the 66 rows that remain.'],
      },
      {
        id: '2.3.2',
        title: 'Random Sample of DataFrame',
        level: 2,
        prompt: 'Drop rows with missing `salary_year_avg`, take a random sample of five rows with `random_state=42`, and print `job_title` and `salary_year_avg` as whole dollars without the index.',
        starter: '# jobs is already loaded\nsample = ...\nprint(...)\n',
        hints: ['`jobs.dropna(subset=["salary_year_avg"]).sample(n=5, random_state=42).copy()`.', 'Convert the salary column with `.astype(int)` before selecting the two columns.', 'Use `.to_string(index=False)`.'],
        solution: 'sample = jobs.dropna(subset=["salary_year_avg"]).sample(n=5, random_state=42).copy()\nsample["salary_year_avg"] = sample["salary_year_avg"].astype(int)\nprint(sample[["job_title", "salary_year_avg"]].to_string(index=False))',
        steps: ['Dropping missing salaries first makes the sample about jobs with pay data.', '`random_state=42` fixes which five rows are chosen.', 'The output is the same every time you run the code.'],
      },
      {
        id: '2.3.3',
        title: 'Fill Missing Salaries',
        level: 2,
        prompt: 'Fill each missing `salary_year_avg` with the median salary of its own `job_title_short` group. Print `Filled N missing salaries` (where N is the count before filling), then `Missing now: 0`.',
        starter: '# jobs is already loaded\nmissing_before = ...\njobs["salary_year_avg"] = ...\nprint(...)\nprint(...)\n',
        hints: ['Count missing values before filling: `int(jobs["salary_year_avg"].isna().sum())`.', 'Use `jobs.groupby("job_title_short")["salary_year_avg"].transform(lambda s: s.fillna(s.median()))`.', 'Print the two lines exactly as described.'],
        solution: 'missing_before = int(jobs["salary_year_avg"].isna().sum())\njobs["salary_year_avg"] = jobs.groupby("job_title_short")["salary_year_avg"].transform(lambda s: s.fillna(s.median()))\nprint(f"Filled {missing_before} missing salaries")\nprint(f"Missing now: {int(jobs[\'salary_year_avg\'].isna().sum())}")',
        steps: ['`missing_before` records how many values were empty.', '`groupby(...).transform(...)` calculates a median inside each role and aligns the result to the original rows.', '`fillna` uses that role-level median, and the final check confirms zero gaps remain.'],
      },
    ],
  },
];
