import type { ChapterDraft } from './types';
import {
  DATASET_CONTEXT,
  DATASET_LABEL,
  JOBS_INTRO,
  JOBS_INTRO_LABEL,
  JOBS_CSV_CONTEXT,
} from './contexts';

const PLOT_INTRO_CONTEXT = `months = ["Jan", "Feb", "Mar", "Apr"]
postings = [42, 48, 45, 53]

roles = ["Data Analyst", "Data Engineer", "Data Scientist"]
salaries = [85000, 125000, 135000]
`;

const LABEL_CONTEXT = `import pandas as pd

roles = ["Data Analyst", "Data Engineer", "Data Scientist"]
salaries = [85000, 125000, 135000]
salary_by_role = pd.Series(salaries, index=roles).sort_values()

months = ["Jan", "Feb", "Mar", "Apr"]
postings = [42, 48, 45, 53]
`;

export const pandasCore: ChapterDraft[] = [
  {
    id: 'pandas-intro',
    part: 'part-2',
    title: 'pandas: introduction',
    shortTitle: 'pandas: intro',
    dek: 'Meet the DataFrame: a table with named columns, real types, and superpowers for filtering and summarizing.',
    minutes: 10,
    source: 'Basics · 1.23 Pandas Intro',
    objectives: [
      'Load a CSV into a pandas DataFrame.',
      'Tell a Series from a DataFrame.',
      'Select a column and view the first or last rows.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**pandas** is the table library for Python. It gives you two main objects: a **DataFrame** (a whole table) and a **Series** (one column). If you have used a spreadsheet, you already understand the shape.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Load once, then explore',
        code: `import pandas as pd

jobs = pd.read_csv("data/jobs.csv")
print(jobs.shape)       # (72, 17): 72 rows, 17 columns
print(jobs.columns.tolist())
print(jobs.head(3))     # first three rows
print(jobs.tail(3))     # last three rows`,
      },
      {
        type: 'p',
        text: '`read_csv` reads the header row and turns each column into a Series. It also infers types: whole numbers become `int64` or `float64` when missing values exist, `True`/`False` become `bool`, and text becomes `object` or `string`.',
      },
      { type: 'h', text: 'DataFrame vs. Series' },
      {
        type: 'table',
        headers: ['Object', 'What it is', 'How to get one'],
        rows: [
          ['DataFrame', 'A 2D table with rows and named columns', '`pd.read_csv(...)`, `pd.DataFrame({...})`'],
          ['Series', 'A single labeled column', '`jobs["job_title"]`'],
          ['Index', 'Row labels along the left side', '`jobs.index` (default `0, 1, 2, ...`)'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Selecting one column gives a Series',
        code: `titles = jobs["job_title"]
print(type(titles))     # <class 'pandas.core.series.Series'>
print(titles.head())    # first five titles
print(jobs[["job_title", "job_country"]].head())  # two columns: a DataFrame`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'If loading the dataset fails',
        text: 'The original course had a dataset URL change in 2025. In this fieldbook the file is bundled at `data/jobs.csv`, so loading works offline. If you move code to your own notebook, download the CSV into a `data/` folder and check that the path is relative to the notebook, not to your home folder.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Look before you compute',
        text: 'Always print `.shape`, `.head()`, and `.columns` before writing a long analysis. Five seconds of looking prevents ten minutes of debugging a column name you guessed.',
      },
      {
        type: 'callout',
        tone: 'idea',
        title: 'The 57th row in pandas',
        text: 'Row labels start at `0`. `.loc[57]` asks for the row whose index label is 57; `.iloc[57]` asks for the 58th row by position. In Part 3 you will learn to choose between them deliberately.',
      },
    ],
    context: JOBS_INTRO,
    contextLabel: JOBS_INTRO_LABEL,
    exercises: [
      {
        id: '1.23.1',
        title: 'Load and Display Last 5 Rows',
        level: 1,
        prompt: 'The lab already has `jobs` loaded. Print the last five rows of the DataFrame.',
        starter: '# jobs is already loaded\nprint(jobs....)\n',
        hints: ['The method for the end of a table is `.tail()`.', 'Pass `5` inside the parentheses: `jobs.tail(5)`.'],
        solution: 'print(jobs.tail(5))',
        steps: ['`.tail(5)` returns a new DataFrame with the last five rows.', '`print` shows the rows and their original index labels.'],
      },
      {
        id: '1.23.2',
        title: 'Select Job Location Column',
        level: 1,
        prompt: 'Print the `job_location` column as a Series.',
        starter: '# jobs is already loaded\nprint(jobs[...])\n',
        hints: ['Use square brackets with the column name as a string.', '`jobs["job_location"]` returns a Series.'],
        solution: 'print(jobs["job_location"])',
        steps: ['Square brackets with one column name return a Series.', 'The left column of the output is the index.'],
      },
      {
        id: '1.23.3',
        title: 'Select Search Location Column',
        level: 1,
        prompt: 'Print the `search_location` column as a Series.',
        starter: '# jobs is already loaded\nprint(...)\n',
        hints: ['Use `jobs["search_location"]`.', 'Do not use dot notation; brackets are safer when column names have special characters.'],
        solution: 'print(jobs["search_location"])',
        steps: ['Select the column by its exact name.', 'Print the Series.'],
      },
      {
        id: '1.23.4',
        title: 'Select Job Title from 57th Row Element',
        level: 1,
        prompt: 'For this lab, `jobs` holds all 72 rows from `data/jobs.csv`. Use `.loc` to select the `job_title` at row label `57` and print it.',
        starter: '# jobs is loaded from the full dataset\nprint(...)\n',
        hints: ['`.loc[row_label, "column_name"]` selects one cell.', 'Write `jobs.loc[57, "job_title"]`.'],
        solution: 'print(jobs.loc[57, "job_title"])',
        steps: ['`.loc[57, "job_title"]` finds the row labeled `57` and the column named `job_title`.', 'Print the single string that comes back.'],
        context: JOBS_CSV_CONTEXT,
        contextLabel: 'Loads all 72 rows of data/jobs.csv into jobs with pandas.read_csv().',
      },
    ],
  },
  {
    id: 'pandas-inspection',
    part: 'part-2',
    title: 'pandas: inspection',
    shortTitle: 'pandas: inspection',
    dek: 'Ask a new table basic questions: how big is it, what types are here, what is missing, and what values repeat?',
    minutes: 14,
    source: 'Basics · 1.24 Pandas Inspection',
    objectives: [
      'Inspect shape, types, and summary statistics.',
      'Filter rows with boolean masks.',
      'Count missing values and unique values by column.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Inspection is the first real step of any analysis. Before you clean or aggregate, find out what you have. pandas gives you a few one-line questions that reveal most data problems.',
      },
      {
        type: 'table',
        headers: ['Question', 'Code', 'What to look for'],
        rows: [
          ['How big is it?', '`jobs.shape`', 'Row and column counts'],
          ['What are the types?', '`jobs.dtypes`', 'Numbers stored as text, dates stored as text'],
          ['What is missing?', '`jobs.isna().sum()`', 'Columns with non-zero counts'],
          ['What does a row look like?', '`jobs.iloc[2]`', 'A single row by position'],
          ['What values appear?', '`jobs["job_country"].unique()`', 'Spellings, extra spaces, unexpected categories'],
          ['How often?', '`jobs["job_country"].value_counts()`', 'The shape of the distribution'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A five-minute inspection routine',
        code: `print(jobs.shape)
print(jobs.dtypes)
print(jobs.isna().sum()[lambda s: s > 0])
print(jobs["job_country"].nunique())
print(jobs["job_schedule_type"].value_counts())`,
      },
      { type: 'h', text: 'Filtering with a boolean mask' },
      {
        type: 'p',
        text: 'A comparison on a column produces a Series of `True` and `False`. Put that mask inside `jobs[...]` and you get only the rows where it is `True`.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `full_time = jobs[jobs["job_schedule_type"] == "Full-time"]
print(full_time.shape)

remote_us = jobs[(jobs["job_country"] == "United States") & jobs["job_work_from_home"]]
print(remote_us[["job_title", "job_location"]].head(3))`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Wrap each condition in parentheses',
        text: 'Use `&` for “and” and `|` for “or” between boolean Series. Each condition needs its own parentheses because `&` has higher precedence than `==`. `jobs[a == 1 & b == 2]` is a bug; `jobs[(a == 1) & (b == 2)]` is correct.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'About the “code needed” notes',
        text: 'The original course marks short sections where you should type code yourself. Treat every code block in this book that way: type it, change one value, and predict the output before you run it.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: '`.iloc` vs. `.loc` for a first look',
        text: 'For quick inspection, `jobs.iloc[2]` gives the third row by position. Use `.iloc` for a row number you counted, and `.loc` for an index label such as a job ID.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '1.24.1',
        title: 'Access Third Row',
        level: 1,
        prompt: 'Print the third row of `jobs` by position using `.iloc`.',
        starter: '# jobs is already loaded\nprint(jobs....)\n',
        hints: ['Position starts at `0`, so the third row is at position `2`.', 'Use `jobs.iloc[2]`.'],
        solution: 'print(jobs.iloc[2])',
        steps: ['`.iloc[2]` selects the third row.', 'The result is a Series whose labels are the column names.'],
      },
      {
        id: '1.24.2',
        title: 'Unique Job Countries',
        level: 2,
        prompt: 'Print the sorted list of unique values in `job_country`.',
        starter: '# jobs is already loaded\ncountries = ...\nprint(countries)\n',
        hints: ['`.unique()` returns the distinct values.', 'Wrap the result in `sorted(...)` to get a list in alphabetical order.', '`sorted(jobs["job_country"].unique())` works.'],
        solution: 'countries = sorted(jobs["job_country"].unique())\nprint(countries)',
        steps: ['`.unique()` returns an array of distinct countries.', '`sorted` converts it to an alphabetically ordered list.'],
      },
      {
        id: '1.24.3',
        title: 'Filter by Job Schedule Type and Display',
        level: 2,
        prompt: 'Filter to rows where `job_schedule_type` is `"Full-time"`. Print the `job_title` of the first five matching rows as a list.',
        starter: '# jobs is already loaded\nfull_time = ...\nprint(...)\n',
        hints: ['Build a boolean mask: `jobs["job_schedule_type"] == "Full-time"`.', 'Use `.head()` after selecting `job_title`, then `.tolist()`.'],
        solution: 'full_time = jobs[jobs["job_schedule_type"] == "Full-time"]\nprint(full_time["job_title"].head().tolist())',
        steps: ['The boolean mask keeps only full-time rows.', '`["job_title"]` selects one column; `.head()` takes five rows; `.tolist()` returns a plain list.'],
      },
      {
        id: '1.24.4',
        title: 'Check Missing Values',
        level: 3,
        prompt: 'Count missing values in every column. Print a dictionary that contains only the columns with at least one missing value.',
        starter: '# jobs is already loaded\nmissing = ...\nprint(...)\n',
        hints: ['`jobs.isna().sum()` returns a count per column.', 'Filter with `missing[missing > 0]`.', 'Convert the filtered Series with `.to_dict()` before printing.'],
        solution: 'missing = jobs.isna().sum()\nprint(missing[missing > 0].to_dict())',
        steps: ['`jobs.isna()` marks each empty cell as `True`.', '`.sum()` counts the `True` values in each column.', 'Filtering to counts above zero and converting to a dictionary gives readable output: only the two salary columns are missing.'],
      },
    ],
  },
  {
    id: 'pandas-cleaning',
    part: 'part-2',
    title: 'pandas: cleaning',
    shortTitle: 'pandas: cleaning',
    dek: 'Sort, derive, parse, and drop. Turn a raw table into one you can trust for analysis.',
    minutes: 11,
    source: 'Basics · 1.25 Pandas Cleaning',
    objectives: [
      'Sort rows and derive new columns.',
      'Parse dates with `pd.to_datetime` and use the `.dt` accessor.',
      'Drop rows with missing values only where it is safe.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Cleaning is not a single step. It is a series of small, named changes, each easy to check: sort by a column, add a derived column, parse a date, handle missing values.',
      },
      { type: 'h', text: 'Sorting' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Highest salary first, missing values removed for the ranking',
        code: `top = (
    jobs.dropna(subset=["salary_year_avg"])
    .sort_values("salary_year_avg", ascending=False)
    .head(5)
)
print(top[["job_title", "salary_year_avg"]])`,
      },
      { type: 'h', text: 'Creating a new column' },
      {
        type: 'p',
        text: 'Assign to a new column name and pandas fills one value per row. Here we copy the boolean work-from-home flag into a shorter, clearer column and extract the posting year from a date.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `jobs["is_remote"] = jobs["job_work_from_home"].astype(bool)
print(jobs["is_remote"].sum())     # number of remote postings

jobs["posted_year"] = jobs["job_posted_date"].dt.year
print(jobs["posted_year"].value_counts().sort_index())`,
      },
      { type: 'h', text: 'Dates need to be dates' },
      {
        type: 'p',
        text: 'CSV files store dates as text. `pd.to_datetime` turns that text into a real timestamp so you can subtract dates, extract the month, or resample by week. Pass `parse_dates=["job_posted_date"]` to `read_csv` when loading.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `jobs = pd.read_csv("data/jobs.csv", parse_dates=["job_posted_date"])

print(jobs["job_posted_date"].dtype)            # datetime64[...]
print(jobs["job_posted_date"].dt.month.head(3).tolist())
print(jobs["job_posted_date"].dt.day_name().head(3).tolist())`,
      },
      { type: 'h', text: 'Missing values: drop or fill?' },
      {
        type: 'list',
        items: [
          '`jobs.dropna()` drops a row if **any** column is missing.',
          '`jobs.dropna(subset=["salary_year_avg"])` drops only rows missing that column.',
          '`jobs["salary_year_avg"].fillna(value)` replaces missing values with a chosen value.',
          'Dropping is safe when missing rows are few and not special. Filling is better when every row matters and you can justify the replacement.',
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Copy before you change a filtered table',
        text: 'If you filter a DataFrame and then assign a new column, pandas may warn that you are modifying a slice. Add `.copy()` after the filter to make an independent table.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `# Safe: make an independent copy before adding columns
us_jobs = jobs[jobs["job_country"] == "United States"].copy()
us_jobs["salary_k"] = us_jobs["salary_year_avg"] / 1000`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Never overwrite your raw file',
        text: 'Read the raw CSV, clean it into a new variable or a new file, and keep the raw file unchanged. When a number looks wrong later, you can always go back to the source.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '1.25.1',
        title: 'Sort by Salary',
        level: 1,
        prompt: 'Drop rows with missing `salary_year_avg`, sort by that column from highest to lowest, and print the top five rows with `job_title` and `salary_year_avg` (as whole dollars, no index column).',
        starter: '# jobs is already loaded\ntop = ...\nprint(...)\n',
        hints: ['Start with `jobs.dropna(subset=["salary_year_avg"])`.', 'Chain `.sort_values("salary_year_avg", ascending=False).head(5).copy()`.', 'Convert the salary column with `.astype(int)` before formatting the output.'],
        solution: 'top = jobs.dropna(subset=["salary_year_avg"]).sort_values("salary_year_avg", ascending=False).head(5).copy()\ntop["salary_year_avg"] = top["salary_year_avg"].astype(int)\nprint(top[["job_title", "salary_year_avg"]].to_string(index=False))',
        steps: [
          '`dropna(subset=...)` removes only rows whose salary is missing.',
          '`sort_values(..., ascending=False)` puts the largest salary first; `.head(5)` keeps the top five.',
          '`.copy()` makes the slice safe to edit; `.astype(int)` avoids `.0` in the output; `.to_string(index=False)` hides the row labels.',
        ],
      },
      {
        id: '1.25.2',
        title: 'Create Remote Column',
        level: 1,
        prompt: 'Create a boolean column `is_remote` from `job_work_from_home`, then print the number of remote postings.',
        starter: '# jobs is already loaded\njobs["is_remote"] = ...\nprint(...)\n',
        hints: ['Use `jobs["job_work_from_home"].astype(bool)`.', 'A boolean Series summed with `.sum()` counts the `True` values.'],
        solution: 'jobs["is_remote"] = jobs["job_work_from_home"].astype(bool)\nprint(jobs["is_remote"].sum())',
        steps: ['Assignment creates the new column aligned by row.', '`True` counts as `1` and `False` as `0`, so `.sum()` returns the number of remote postings.'],
      },
      {
        id: '1.25.3',
        title: 'Extract Year from Date',
        level: 1,
        prompt: 'Create a `posted_year` column from `job_posted_date`. Print a dictionary that maps each year to the number of postings.',
        starter: '# jobs is already loaded\njobs["posted_year"] = ...\nprint(...)\n',
        hints: ['Use `.dt.year` on the datetime column.', 'Use `value_counts().sort_index().to_dict()` for a clean year-to-count mapping.'],
        solution: 'jobs["posted_year"] = jobs["job_posted_date"].dt.year\nprint(jobs["posted_year"].value_counts().sort_index().to_dict())',
        steps: ['`.dt.year` returns the year of each timestamp.', '`value_counts()` counts postings per year; `sort_index()` puts 2023 before 2024; `.to_dict()` prints a simple mapping.'],
      },
      {
        id: '1.25.4',
        title: 'Drop Missing Salaries',
        level: 2,
        prompt: 'Drop rows where `salary_year_avg` is missing. Print how many rows were removed, then how many remain.',
        starter: '# jobs is already loaded\ncleaned = ...\nprint(...)\nprint(...)\n',
        hints: ['Use `.dropna(subset=["salary_year_avg"])`.', 'Rows removed = `len(jobs) - len(cleaned)`; rows remaining = `len(cleaned)`.'],
        solution: 'cleaned = jobs.dropna(subset=["salary_year_avg"])\nprint(len(jobs) - len(cleaned))\nprint(len(cleaned))',
        steps: ['The cleaned table drops only rows missing a yearly salary.', 'The original table still has 72 rows, so the difference is the count removed.', '`len(cleaned)` gives the rows that remain.'],
      },
    ],
  },
  {
    id: 'pandas-analysis',
    part: 'part-2',
    title: 'pandas: analysis',
    shortTitle: 'pandas: analysis',
    dek: 'Group, aggregate, sort, and rank. Move from “what is in the table?” to “what does the table mean?”',
    minutes: 10,
    source: 'Basics · 1.26 Pandas Analysis; Exercise: Pandas Basics',
    objectives: [
      'Compute means, medians, and counts with pandas.',
      'Summarize groups with `groupby`.',
      'Find the highest and lowest groups without eyeballing a table.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Analysis with pandas follows a pattern called **split, apply, combine**: split the rows into groups, apply a calculation to each group, and combine the results into a new table or Series.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Average and median salary for each role',
        code: `by_role = jobs.groupby("job_title_short")["salary_year_avg"]
print(by_role.mean().sort_values(ascending=False).round(0))
print(by_role.median().sort_values(ascending=False).round(0))`,
      },
      {
        type: 'p',
        text: '`.mean()` and `.median()` answer different questions. The mean is pulled by a few very high salaries; the median is the middle value when salaries are sorted. If one senior role pays far more than the rest, the mean for that role will sit above the typical posting.',
      },
      { type: 'h', text: 'The everyday summaries' },
      {
        type: 'table',
        headers: ['Question', 'Code', 'Returns'],
        rows: [
          ['How many rows?', '`jobs["job_id"].count()`', 'One number'],
          ['What is typical pay?', '`jobs["salary_year_avg"].median()`', 'One number'],
          ['How many of each?', '`jobs["job_country"].value_counts()`', 'A Series, highest first'],
          ['Which group is highest?', '`grouped.idxmax()`', 'The group label'],
          ['Top 5 rows by a column', '`jobs.nlargest(5, "salary_year_avg")`', 'A DataFrame'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Grouping by two keys and naming the result',
        code: `summary = (
    jobs.groupby(["job_title_short", "job_schedule_type"])["salary_year_avg"]
    .agg(["count", "median"])
    .round(0)
)
print(summary.head(8))`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Missing values are skipped by default',
        text: '`mean()` and `median()` ignore missing values. That is useful, but it means each role’s average may be based on a different number of postings. Include `.count()` when the difference matters.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Exercise: Pandas Basics',
        text: 'The five labs in this chapter are the course’s “Pandas Basics” exercise. They move from a single mean to grouped answers, which is the core rhythm of exploratory analysis.',
      },
      {
        type: 'callout',
        tone: 'idea',
        title: 'A number is not an insight',
        text: '“The mean salary is $124,000” is a number. “Data Scientist roles have the highest median pay, but only nine postings mention them” is an insight: it combines a value with context and a caution.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '1.26.1',
        title: 'Calculate Mean Salary',
        level: 1,
        prompt: 'Compute the mean of `salary_year_avg`, rounded to two decimal places, and print it.',
        starter: '# jobs is already loaded\nmean_salary = ...\nprint(mean_salary)\n',
        hints: ['Select the column, call `.mean()`, then chain `.round(2)`.', '`jobs["salary_year_avg"].mean().round(2)` returns a number.'],
        solution: 'mean_salary = jobs["salary_year_avg"].mean().round(2)\nprint(mean_salary)',
        steps: ['`.mean()` adds all non-missing salaries and divides by their count.', '`.round(2)` keeps two decimals for a readable result.'],
      },
      {
        id: '1.26.2',
        title: 'Calculate Median Salary',
        level: 1,
        prompt: 'Compute the median of `salary_year_avg`, rounded to two decimal places, and print it.',
        starter: '# jobs is already loaded\nmedian_salary = ...\nprint(median_salary)\n',
        hints: ['Use `.median()` instead of `.mean()`.', 'Chain `.round(2)`.'],
        solution: 'median_salary = jobs["salary_year_avg"].median().round(2)\nprint(median_salary)',
        steps: ['`.median()` sorts the non-missing salaries and takes the middle value.', 'Unlike the mean, it is not pulled by a small number of extreme values.'],
      },
      {
        id: '1.26.3',
        title: 'Average Hourly Salary by Job Title',
        level: 2,
        prompt: 'Group by `job_title_short`, compute the mean of `salary_hourly_avg`, sort from highest to lowest, round to two decimals, and print the resulting Series.',
        starter: '# jobs is already loaded\navg_hourly = ...\nprint(avg_hourly)\n',
        hints: ['`jobs.groupby("job_title_short")["salary_hourly_avg"].mean()`.', 'Chain `.sort_values(ascending=False).round(2)`.'],
        solution: 'avg_hourly = jobs.groupby("job_title_short")["salary_hourly_avg"].mean().sort_values(ascending=False).round(2)\nprint(avg_hourly)',
        steps: ['`groupby` splits rows by short job title.', '`.mean()` calculates one average per group; `sort_values` ranks them; `round(2)` cleans up the display.'],
      },
      {
        id: '1.26.4',
        title: 'Job with Lowest Hourly Salary',
        level: 2,
        prompt: 'Find the `job_title_short` with the lowest average `salary_hourly_avg`. Print it with its average rounded to two decimals, like `BI Developer: 29.48`.',
        starter: '# jobs is already loaded\navg_hourly = ...\nlowest_title = ...\nprint(...)\n',
        hints: ['Compute the group means first.', '`.idxmin()` returns the index label of the smallest value.', 'Use `.loc[lowest_title]` to get the value for that label.'],
        solution: 'avg_hourly = jobs.groupby("job_title_short")["salary_hourly_avg"].mean()\nlowest_title = avg_hourly.idxmin()\nprint(f"{lowest_title}: {avg_hourly.loc[lowest_title]:.2f}")',
        steps: ['Group means give one number per short job title.', '`idxmin()` identifies the group with the smallest mean.', '`.loc[...]` fetches its value, and the f-string formats the line.'],
      },
      {
        id: '1.26.5',
        title: 'Job Count by Country',
        level: 2,
        prompt: 'Count postings by `job_country`. Keep only countries with at least five postings, and print the resulting Series in descending count order.',
        starter: '# jobs is already loaded\ncounts = ...\nprint(...)\n',
        hints: ['`jobs["job_country"].value_counts()` is already sorted from highest to lowest.', 'Filter the Series with `counts[counts >= 5]`.'],
        solution: 'counts = jobs["job_country"].value_counts()\nprint(counts[counts >= 5])',
        steps: ['`value_counts()` ranks countries by how many rows they have.', 'The boolean filter keeps only counts of five or more.', 'Print the filtered Series.'],
      },
    ],
  },
  {
    id: 'matplotlib-intro',
    part: 'part-2',
    title: 'matplotlib: introduction',
    shortTitle: 'matplotlib: intro',
    dek: 'Draw your first line and bar chart. A chart is a question answered with shape instead of rows.',
    minutes: 4,
    source: 'Basics · 1.28 Matplotlib Intro',
    objectives: [
      'Create a line plot and a bar chart with pyplot.',
      'Name the title and axis labels.',
      'Understand figure, axes, and `plt.show()` in the browser lab.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**matplotlib** is the plotting library underneath most Python charts. You give it values, and it draws them on a **figure**. The figure contains one or more **axes** (a plot area with an x-axis and a y-axis).',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A line chart in five lines',
        code: `import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
postings = [42, 48, 45, 53]

plt.plot(months, postings, marker="o")
plt.title("Job Postings by Month")
plt.xlabel("Month")
plt.ylabel("Postings")
plt.show()`,
      },
      {
        type: 'p',
        text: '`plt.plot(x, y)` draws a line through the points. `marker="o"` puts a dot at each value. The browser lab uses a non-interactive backend and collects each open figure when your code finishes, so `plt.show()` works without a separate window.',
      },
      { type: 'h', text: 'Line or bar?' },
      {
        type: 'table',
        headers: ['Use', 'When', 'Example'],
        rows: [
          ['Line', 'Values follow an order, especially time', 'Monthly job postings'],
          ['Bar', 'You compare separate categories', 'Average salary by role'],
          ['Horizontal bar', 'Category names are long', 'Top skills in job postings'],
          ['Scatter', 'You compare two numbers', 'Pay vs. number of postings'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'The same data as a bar chart',
        code: `roles = ["Data Analyst", "Data Engineer", "Data Scientist"]
salaries = [85000, 125000, 135000]

plt.bar(roles, salaries, color="#2f6f5e")
plt.title("Average Salary by Role")
plt.show()`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Start ugly, then make it clear',
        text: 'A first chart only needs to show the shape. Once you can see the pattern, add labels, sort the bars, and choose colours. You will practise that in the next chapters.',
      },
    ],
    context: PLOT_INTRO_CONTEXT,
    contextLabel: 'Provides two small datasets: months / postings and roles / salaries.',
    exercises: [
      {
        id: '1.28.1',
        title: 'Simple Line Plot',
        level: 1,
        prompt: 'Plot `postings` over `months` as a line with markers. Add the title `Job Postings by Month`, the x-label `Month`, and the y-label `Postings`.',
        starter: 'import matplotlib.pyplot as plt\n\n# months, postings, roles, and salaries are already loaded\n# Draw the line plot, add labels, then call plt.show()\n',
        hints: ['Use `plt.plot(months, postings, marker="o")`.', 'Add `plt.title(...)`, `plt.xlabel(...)`, and `plt.ylabel(...)`.', 'Finish with `plt.show()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nplt.plot(months, postings, marker="o", color="#2f6f5e")\nplt.title("Job Postings by Month")\nplt.xlabel("Month")\nplt.ylabel("Postings")\nplt.show()',
        steps: ['`plt.plot` receives the x values and the y values in matching order.', '`marker="o"` makes each month visible as a point.', 'The labels explain the chart, and `plt.show()` hands the figure to the lab output.'],
        checks: ['plt\\.plot\\s*\\(', 'marker', '\\.title\\s*\\(|\\.set_title\\s*\\('],
      },
      {
        id: '1.28.2',
        title: 'Bar Chart',
        level: 1,
        prompt: 'Draw a bar chart of `salaries` by `roles`. Add the title `Average Salary by Role`, x-label `Role`, and y-label `Salary (USD)`.',
        starter: 'import matplotlib.pyplot as plt\n\n# roles and salaries are already loaded\n# Draw the bar chart, add labels, then call plt.show()\n',
        hints: ['Use `plt.bar(roles, salaries, color="#2f6f5e")`.', 'Add title and axis labels before `plt.show()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nplt.bar(roles, salaries, color=["#e6b566", "#2f6f5e", "#d9643a"])\nplt.title("Average Salary by Role")\nplt.xlabel("Role")\nplt.ylabel("Salary (USD)")\nplt.show()',
        steps: ['`plt.bar` puts one bar at each role label.', 'A list of three colours gives each bar its own colour.', 'Labels and title turn the bars into a readable comparison.'],
        checks: ['\\.bar\\s*\\(', '\\.title\\s*\\(|\\.set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'matplotlib-plotting',
    part: 'part-2',
    title: 'matplotlib: plotting',
    shortTitle: 'matplotlib: plotting',
    dek: 'Choose the right chart shape, sort before you draw, and keep long category names readable.',
    minutes: 13,
    source: 'Basics · 1.29 Matplotlib Plotting',
    objectives: [
      'Aggregate data before plotting it.',
      'Choose between vertical bars, horizontal bars, and lines.',
      'Control figure size, tick rotation, and layout.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Most bad charts fail before the plotting call. They plot every row instead of a summary, or put fifteen long labels on a vertical axis. The order is always: **compute the number you want to show, then choose the chart**.',
      },
      { type: 'h', text: 'Vertical bars: few, short labels' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Bar chart from a value_counts Series',
        code: `country_counts = jobs["job_country"].value_counts().head(8)

fig, ax = plt.subplots(figsize=(9, 4.5))
ax.bar(country_counts.index, country_counts.values, color="#2f6f5e")
ax.set_title("Job Postings by Country")
ax.tick_params(axis="x", rotation=35)
fig.tight_layout()
plt.show()`,
      },
      { type: 'h', text: 'Horizontal bars: long labels' },
      {
        type: 'p',
        text: 'Job titles and skills are long strings. Rotating them 45 degrees on a vertical bar chart still makes the reader tilt their head. A horizontal bar chart gives each label a full line. Sort the values so the largest bar is at the top by calling `.sort_values()` before `.barh()`.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Average salary by role, sorted ascending so the highest is on top',
        code: `avg_salary = (
    jobs.groupby("job_title_short")["salary_year_avg"]
    .mean()
    .sort_values()
)

fig, ax = plt.subplots(figsize=(9, 5))
ax.barh(avg_salary.index, avg_salary.values, color="#d9643a")
ax.set_title("Average Salary by Job Title")
ax.set_xlabel("Average yearly salary (USD)")
fig.tight_layout()
plt.show()`,
      },
      { type: 'h', text: 'Lines: time and trends' },
      {
        type: 'p',
        text: 'When the x-axis is time, a line shows direction. With pandas, set the date column as the index, then use `.resample("MS")` (month start) and an aggregation such as `.mean()` or `.size()`. Drop empty periods so the line does not jump across a gap.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Average yearly salary by month',
        code: `monthly = (
    jobs.dropna(subset=["salary_year_avg"])
    .set_index("job_posted_date")["salary_year_avg"]
    .resample("MS")
    .mean()
    .dropna()
)

fig, ax = plt.subplots(figsize=(9, 4.5))
ax.plot(monthly.index, monthly.values, marker="o", color="#d9643a")
ax.set_title("Average Salary Trend")
fig.autofmt_xdate()
fig.tight_layout()
plt.show()`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Bars must start at zero',
        text: 'A bar’s length encodes its value, so cutting the y-axis makes small differences look huge. Lines may start at a non-zero value; bars should not.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: '`plt` style vs. `fig, ax` style',
        text: 'Both work. `plt.bar(...)` is faster for a quick chart. `fig, ax = plt.subplots(...)` gives you named axes, which is cleaner when you add several panels or need fine control. This book moves toward `fig, ax` as charts get larger.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '1.29.1',
        title: 'Job Country Bar Chart',
        level: 1,
        prompt: 'Count postings by `job_country`, keep the top eight, and draw a vertical bar chart. Title it `Job Postings by Country` and rotate the x tick labels so they are readable.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Summarize, draw, label, and show\n',
        hints: ['`country_counts = jobs["job_country"].value_counts().head(8)`.', 'Use `ax.bar(country_counts.index, country_counts.values)`.', 'Rotate labels with `ax.tick_params(axis="x", rotation=35)`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncountry_counts = jobs["job_country"].value_counts().head(8)\n\nfig, ax = plt.subplots(figsize=(9, 4.5))\nax.bar(country_counts.index, country_counts.values, color="#2f6f5e")\nax.set_title("Job Postings by Country")\nax.tick_params(axis="x", rotation=35)\nfig.tight_layout()\nplt.show()',
        steps: ['`value_counts().head(8)` produces the eight tallest bars in order.', '`ax.bar` draws category labels on the x-axis and counts on the y-axis.', 'Rotation keeps the country names from overlapping, and `tight_layout` keeps them inside the figure.'],
        checks: ['value_counts\\s*\\(', '\\.bar\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '1.29.2',
        title: 'Average Salary Horizontal Bar Chart',
        level: 2,
        prompt: 'Compute the mean `salary_year_avg` for each `job_title_short`. Sort the averages ascending and draw a horizontal bar chart. Title it `Average Salary by Job Title`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Group, sort, draw with barh, label, and show\n',
        hints: ['`jobs.groupby("job_title_short")["salary_year_avg"].mean().sort_values()`.', 'Use `ax.barh(avg_salary.index, avg_salary.values)`.', 'Ascending order puts the largest value at the top of a horizontal chart.'],
        solution: 'import matplotlib.pyplot as plt\n\navg_salary = jobs.groupby("job_title_short")["salary_year_avg"].mean().sort_values()\n\nfig, ax = plt.subplots(figsize=(9, 5))\nax.barh(avg_salary.index, avg_salary.values, color="#d9643a")\nax.set_title("Average Salary by Job Title")\nax.set_xlabel("Average yearly salary (USD)")\nfig.tight_layout()\nplt.show()',
        steps: ['`groupby(...).mean()` produces one average per short job title.', '`sort_values()` orders the Series from lowest to highest; `barh` draws index 0 at the bottom, so the highest average ends up on top.', 'The title and x-label make the comparison self-explanatory.'],
        checks: ['groupby\\s*\\(', '\\.barh\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '1.29.3',
        title: 'Average Salary Trend Line Plot',
        level: 3,
        prompt: 'Drop missing yearly salaries, group them by month, and plot the monthly average as a line with markers. Title the chart `Average Salary Trend`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Resample by month, draw a line with markers, label, and show\n',
        hints: ['Set `job_posted_date` as the index, select `salary_year_avg`, then use `.resample("MS").mean().dropna()`.', 'You can also group by `jobs["job_posted_date"].dt.to_period("M")`.', 'Plot with `ax.plot(monthly.index, monthly.values, marker="o")` and call `fig.autofmt_xdate()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nmonthly = jobs.dropna(subset=["salary_year_avg"]).set_index("job_posted_date")["salary_year_avg"].resample("MS").mean().dropna()\n\nfig, ax = plt.subplots(figsize=(9, 4.5))\nax.plot(monthly.index, monthly.values, marker="o", color="#d9643a")\nax.set_title("Average Salary Trend")\nax.set_ylabel("Average yearly salary (USD)")\nfig.autofmt_xdate()\nfig.tight_layout()\nplt.show()',
        steps: ['A datetime index lets pandas group by calendar period with `.resample("MS")`. `.mean()` gives one average per month and `.dropna()` removes empty months.', 'The line connects monthly averages in time order; markers show where each month sits.', '`fig.autofmt_xdate()` angles the date labels so they do not collide.'],
        checks: ['resample\\s*\\(|groupby\\s*\\(', '\\.plot\\s*\\(', 'marker', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'matplotlib-labeling',
    part: 'part-2',
    title: 'matplotlib: labeling',
    shortTitle: 'matplotlib: labeling',
    dek: 'Titles, axis labels, legends, and annotations. Give every chart the words it needs to stand alone.',
    minutes: 6,
    source: 'Basics · 1.30 Matplotlib Labeling',
    objectives: [
      'Write a chart title and clear axis labels.',
      'Add value labels to bars and annotations to a line.',
      'Use a legend and a light grid without adding clutter.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A chart often travels without you: it gets pasted into a slide, a README, or a report. If it needs you standing next to it to explain the axes, it is unfinished. **Labeling** is the difference between a plot and a chart.',
      },
      { type: 'h', text: 'The four labels every chart needs' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Title:** the question or the claim, for example `Salary by Role` or `Data Engineer pay is highest in the US`.',
          '**X-axis label:** what each position or bar means, including units if needed.',
          '**Y-axis label:** what the height or length measures. Include units: `Postings`, `Salary (USD)`.',
          '**Legend:** only when colour or line style encodes a group. One series does not need a legend box.',
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Value labels on bars',
        code: `fig, ax = plt.subplots(figsize=(8, 4.5))
bars = ax.bar(roles, salaries, color="#2f6f5e")

labels = [f"\${value:,.0f}" for value in salaries]
ax.bar_label(bars, labels=labels, padding=4)

ax.set_title("Salary by Role", loc="left", fontweight="bold")
ax.set_xlabel("Role")
ax.set_ylabel("Salary (USD)")
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'p',
        text: '`ax.bar_label` puts a label at the end of each bar. It is easier and safer than calculating text coordinates by hand. Use `padding` to leave a little air.',
      },
      { type: 'h', text: 'Annotating a point' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Point at the peak without covering the line',
        code: `peak = max(postings)
peak_month = months[postings.index(peak)]

fig, ax = plt.subplots(figsize=(8, 4.5))
ax.plot(months, postings, marker="o", label="Postings")
ax.annotate(
    f"Peak: {peak_month} ({peak})",
    xy=(peak_month, peak),
    xytext=(0, 14),
    textcoords="offset points",
    ha="center",
)
ax.set_title("Job Postings by Month", loc="left")
ax.set_xlabel("Month")
ax.set_ylabel("Open postings")
ax.legend(loc="lower right")
ax.grid(axis="y", alpha=0.3)
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Title on the left',
        text: '`loc="left"` lines the title up with the y-axis, which reads naturally in reports. It is a small choice that makes a chart look designed instead of default.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Do not label every point',
        text: 'A number on every bar is helpful when there are five or six bars. On thirty bars it becomes noise. Label selectively, or put exact values in a table next to the chart.',
      },
    ],
    context: LABEL_CONTEXT,
    contextLabel: 'Loads roles, salaries, salary_by_role, months, and postings for labeling practice.',
    exercises: [
      {
        id: '1.30.1',
        title: 'Bar Chart with Labels',
        level: 1,
        prompt: 'Draw a bar chart of `salaries` by `roles` (use one colour per bar). Add dollar value labels above the bars, the title `Salary by Role`, x-label `Role`, and y-label `Salary (USD)`.',
        starter: 'import matplotlib.pyplot as plt\n\n# roles and salaries are already loaded\n# Draw, label bars, add titles and axis labels, then show\n',
        hints: ['Save the return value of `ax.bar(...)` as `bars`.', '`ax.bar_label(bars, labels=[f"${v:,.0f}" for v in salaries], padding=4)`.', 'Set the labels with `ax.set_title`, `ax.set_xlabel`, and `ax.set_ylabel`.'],
        solution: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nbars = ax.bar(roles, salaries, color=["#e6b566", "#2f6f5e", "#d9643a"])\nax.bar_label(bars, labels=[f"${value:,.0f}" for value in salaries], padding=4)\nax.set_title("Salary by Role", loc="left", fontweight="bold")\nax.set_xlabel("Role")\nax.set_ylabel("Salary (USD)")\nax.spines[["top", "right"]].set_visible(False)\nplt.tight_layout()\nplt.show()',
        steps: ['`ax.bar` returns a container of bars; pass it to `ax.bar_label` so matplotlib can place the text automatically.', 'The list comprehension formats each salary as a whole-dollar string.', 'Axis labels add units and meaning; hiding the top and right spines reduces visual noise.'],
        checks: ['\\.bar\\s*\\(', 'bar_label\\s*\\(|ax\\.text\\s*\\(', 'set_xlabel\\s*\\(', 'set_ylabel\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '1.30.2',
        title: 'Horizontal Bar Chart with Labels',
        level: 2,
        prompt: 'Draw a horizontal bar chart from `salary_by_role` (it is already sorted). Add dollar value labels at the end of each bar, the title `Average Salary by Role`, x-label `Salary (USD)`, and y-label `Role`.',
        starter: 'import matplotlib.pyplot as plt\n\n# salary_by_role is already loaded and sorted\n# Draw with barh, label the bars, add labels and title, then show\n',
        hints: ['`bars = ax.barh(salary_by_role.index, salary_by_role.values)`.', 'Use `ax.bar_label(bars, labels=[...], padding=4)`.', 'Set `ax.set_xlim(0, 155000)` so the labels fit inside the figure.'],
        solution: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(8, 4))\nbars = ax.barh(salary_by_role.index, salary_by_role.values, color="#2f6f5e")\nax.bar_label(bars, labels=[f"${value:,.0f}" for value in salary_by_role.values], padding=4)\nax.set_title("Average Salary by Role", loc="left", fontweight="bold")\nax.set_xlabel("Salary (USD)")\nax.set_ylabel("Role")\nax.set_xlim(0, 155000)\nax.spines[["top", "right"]].set_visible(False)\nplt.tight_layout()\nplt.show()',
        steps: ['The sorted Series puts the highest salary on top when passed to `barh`.', '`bar_label` places each formatted value just past the end of its bar.', 'The x-limit leaves room for the longest label so it is not clipped.'],
        checks: ['\\.barh\\s*\\(', 'bar_label\\s*\\(|ax\\.text\\s*\\(', 'set_xlabel\\s*\\(', 'set_ylabel\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '1.30.3',
        title: 'Line Chart with Labels',
        level: 3,
        prompt: 'Plot `postings` over `months` with markers. Annotate the peak month and value, add the title `Job Postings by Month`, x-label `Month`, y-label `Open postings`, a legend named `Postings`, and a light grid on the y-axis.',
        starter: 'import matplotlib.pyplot as plt\n\n# months and postings are already loaded\n# Plot, annotate the peak, add labels, legend, grid, then show\n',
        hints: ['Find the peak with `peak = max(postings)` and its position with `postings.index(peak)`.', 'Call `ax.plot(..., label="Postings")` so the legend has something to show.', 'Use `ax.annotate(..., xy=(month, peak), xytext=(0, 14), textcoords="offset points", ha="center")`.'],
        solution: 'import matplotlib.pyplot as plt\n\npeak = max(postings)\npeak_index = postings.index(peak)\npeak_month = months[peak_index]\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nax.plot(months, postings, marker="o", linewidth=2.2, color="#2f6f5e", label="Postings")\nax.annotate(f"Peak: {peak_month} ({peak})", xy=(peak_month, peak), xytext=(0, 14), textcoords="offset points", ha="center", fontsize=9)\nax.set_title("Job Postings by Month", loc="left", fontweight="bold")\nax.set_xlabel("Month")\nax.set_ylabel("Open postings")\nax.legend(loc="lower right")\nax.grid(axis="y", alpha=0.3)\nax.spines[["top", "right"]].set_visible(False)\nplt.tight_layout()\nplt.show()',
        steps: ['The peak value is `53`, at index `3`, which is `"Apr"`.', '`ax.annotate` places text 14 points above that point without hard-coding the axis scale.', 'The legend explains the series, the grid helps read values, and the axis labels name both dimensions.'],
        checks: ['\\.plot\\s*\\(', 'annotate\\s*\\(|ax\\.text\\s*\\(', 'legend\\s*\\(', 'set_xlabel\\s*\\(', 'set_ylabel\\s*\\(', 'grid\\s*\\('],
      },
    ],
  },
  {
    id: 'pandas-plotting',
    part: 'part-2',
    title: 'Plotting with pandas',
    shortTitle: 'Pandas plotting',
    dek: 'Let the DataFrame draw the chart: `.plot()` turns a Series or DataFrame into bars, lines, and more in one line.',
    minutes: 5,
    source: 'Basics · 1.31 Matplotlib Pandas Plotting; Exercise: Matplotlib Basics',
    objectives: [
      'Draw bar, horizontal bar, and line charts with `.plot()`.',
      'Pass matplotlib axes and options into pandas plotting.',
      'Use quick plots to explore, then refine the ones you keep.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'pandas plotting is a thin, convenient layer over matplotlib. A Series knows its own labels, so `series.plot(kind="bar")` already has x-tick labels. A DataFrame plots each numeric column as its own series.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Two quick charts from pandas',
        code: `import matplotlib.pyplot as plt

top_locations = jobs["search_location"].value_counts().head(5)
top_locations.plot(kind="bar", color="#2f6f5e", figsize=(8, 4), title="Top Search Locations")
plt.tight_layout()
plt.show()

avg_salary = jobs.groupby("job_title_short")["salary_year_avg"].mean().sort_values()
avg_salary.plot(kind="barh", color="#d9643a", figsize=(8, 4.5), title="Average Salary by Role")
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'p',
        text: 'The `kind` argument chooses the chart: `"bar"`, `"barh"`, `"line"`, `"hist"`, `"box"`, `"kde"`, `"scatter"`, and `"pie"`. `figsize`, `color`, `title`, `rot`, and `grid` are passed through to matplotlib.',
      },
      { type: 'h', text: 'Getting the axes back' },
      {
        type: 'p',
        text: '`.plot()` returns a matplotlib `Axes`. Capture it when you want to keep customizing:',
      },
      {
        type: 'code',
        lang: 'python',
        code: `ax = top_locations.plot(kind="barh", figsize=(8, 4))
ax.set_title("Top Search Locations", loc="left")
ax.set_xlabel("Postings")
ax.set_ylabel("")
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Explore with `.plot()`, present with labels',
        text: 'For your own eyes, a one-line pandas chart is perfect. For a reader, take the extra minute to add a title, axis labels, and a sensible order.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Exercise: Matplotlib Basics',
        text: 'The three labs below are the course’s “Matplotlib Basics” exercise. You will reuse these patterns in the advanced chart chapters.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '1.31.1',
        title: 'Job Posting Location Bar Plot',
        level: 1,
        prompt: 'Use a pandas Series `.plot(kind="bar")` to draw the top five `search_location` counts. Give the chart the title `Top Search Locations` and label both axes.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Count search_location, keep top 5, plot with pandas, add labels, show\n',
        hints: ['`counts = jobs["search_location"].value_counts().head(5)`.', '`ax = counts.plot(kind="bar", figsize=(8, 4))` returns an Axes.', 'Use `ax.set_title`, `ax.set_xlabel`, and `ax.set_ylabel`, then `plt.tight_layout()` and `plt.show()`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncounts = jobs["search_location"].value_counts().head(5)\nfig, ax = plt.subplots(figsize=(8, 4))\ncounts.plot(kind="bar", color="#2f6f5e", ax=ax)\nax.set_title("Top Search Locations")\nax.set_xlabel("Search location")\nax.set_ylabel("Postings")\nplt.tight_layout()\nplt.show()',
        steps: ['`value_counts().head(5)` gives the five most common search locations in descending order.', 'Passing `ax=ax` draws the pandas chart inside your own figure so you can customize it.', 'Title and axis labels finish the chart.'],
        checks: ['\\.plot\\s*\\(', 'kind\\s*=\\s*[\'"]bar[\'"]', 'set_title\\s*\\('],
      },
      {
        id: '1.31.2',
        title: 'Top Job Locations',
        level: 2,
        prompt: 'Filter to postings where `job_country` is `"United States"`. Count `job_location`, keep the top six, and draw a horizontal bar plot with pandas. Title it `Top Locations in the United States`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Filter to the US, count job_location, keep top 6, plot kind="barh"\n',
        hints: ['`us_jobs = jobs[jobs["job_country"] == "United States"]`.', '`locations = us_jobs["job_location"].value_counts().head(6)`.', 'Use `locations.plot(kind="barh", ...)` and invert the y-axis so the largest bar appears on top if you like: `ax.invert_yaxis()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nus_jobs = jobs[jobs["job_country"] == "United States"]\nlocations = us_jobs["job_location"].value_counts().head(6)\nfig, ax = plt.subplots(figsize=(8, 4.5))\nlocations.plot(kind="barh", color="#d9643a", ax=ax)\nax.invert_yaxis()\nax.set_title("Top Locations in the United States")\nax.set_xlabel("Postings")\nax.set_ylabel("Location")\nplt.tight_layout()\nplt.show()',
        steps: ['The boolean filter keeps only US postings.', '`value_counts().head(6)` returns the six most common locations, largest first.', '`kind="barh"` draws horizontal bars; `invert_yaxis()` puts the largest at the top.'],
        checks: ['\\.plot\\s*\\(', 'kind\\s*=\\s*[\'"]barh[\'"]', 'set_title\\s*\\('],
      },
      {
        id: '1.31.3',
        title: 'Job Postings Trend Line Plot',
        level: 2,
        prompt: 'Create a monthly count of postings from `job_posted_date` and plot it with pandas as a line with markers. Title the chart `Monthly Job Postings`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Resample by month, then plot kind="line" with markers\n',
        hints: ['`monthly = jobs.set_index("job_posted_date").resample("MS").size()`.', '`ax = monthly.plot(kind="line", marker="o", figsize=(8, 4))`.', 'Add `ax.set_title("Monthly Job Postings")` and `ax.set_ylabel("Postings")`.'],
        solution: 'import matplotlib.pyplot as plt\n\nmonthly = jobs.set_index("job_posted_date").resample("MS").size()\nfig, ax = plt.subplots(figsize=(8, 4))\nmonthly.plot(kind="line", marker="o", color="#2f6f5e", ax=ax)\nax.set_title("Monthly Job Postings")\nax.set_ylabel("Postings")\nax.set_xlabel("Month")\nax.spines[["top", "right"]].set_visible(False)\nplt.tight_layout()\nplt.show()',
        steps: ['Setting the date column as the index lets `.resample("MS")` group rows by month.', '`.size()` counts rows in each month; the result is a time-indexed Series.', 'pandas uses the index for the x-axis, and `kind="line"` connects the monthly counts.'],
        checks: ['resample\\s*\\(|groupby\\s*\\(', '\\.plot\\s*\\(', 'kind\\s*=\\s*[\'"]line[\'"]', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'check-in',
    part: 'part-2',
    title: 'Check-in: the halfway point',
    shortTitle: 'Mid-course check-in',
    dek: 'Pause before the advanced chapters. Check what you can do now and choose what to revisit.',
    minutes: 2,
    source: 'Course Check-in · Mid-Course Survey',
    kind: 'intro',
    objectives: [
      'Take stock of what feels solid.',
      'Pick one topic to revisit before Part 3.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'You have covered the language basics, table cleaning, summary statistics, and your first charts. That is a real foundation. Before the advanced workflows, take five minutes to check what has stuck.',
      },
      { type: 'h', text: 'I can, without looking…' },
      {
        type: 'list',
        items: [
          'Store a value in a variable and explain the difference between `=` and `==`.',
          'Choose a list, dictionary, set, or tuple for a small data task.',
          'Write a loop and a list comprehension that both filter a list.',
          'Turn a messy column into something cleaner with pandas.',
          'Explain why the median can differ from the mean.',
          'Read a `.shape`, `.head()`, and `.isna().sum()` output.',
          'Draw a labelled bar chart and a line chart from a pandas Series.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'If fewer than five feel solid',
        text: 'That is useful information, not a failure. Pick one chapter from Part 1 or Part 2 and redo two labs without opening the walkthrough. Revisiting is faster than pushing forward with gaps.',
      },
      { type: 'h', text: 'Three questions for yourself' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Which lab made the least sense the first time? Write its number down.',
          'Which idea could you explain to a friend at lunch? That is a strength to build on.',
          'What do you want your capstone project to look like in your portfolio? Keep the answer somewhere visible.',
        ],
      },
      {
        type: 'quote',
        text: 'The goal is not to finish fast. The goal is to finish with skills you can use again next week.',
      },
    ],
  },
];
