import type { ChapterDraft } from './types';
import { DATASET_CONTEXT, DATASET_LABEL } from './contexts';

export const advancedC: ChapterDraft[] = [
  {
    id: 'exporting',
    part: 'part-3',
    title: 'pandas: exporting data',
    shortTitle: 'Exporting data',
    dek: 'Write clean CSV and Excel files, read them back, and keep raw inputs untouched.',
    minutes: 6,
    source: 'Advanced · 2.9 Pandas Exporting Data',
    objectives: [
      'Save a DataFrame to CSV without the index.',
      'Filter before exporting so the file has a clear purpose.',
      'Write and read an Excel workbook with pandas.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Exporting is how an analysis leaves your notebook. A good export is small, named for its contents, and readable by the next tool. Two rules prevent most trouble: **do not write over raw data**, and usually **do not include the index**.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Export a filtered table, then read it back to verify',
        code: `import os
os.makedirs("output", exist_ok=True)

us_jobs = jobs.loc[jobs["job_country"] == "United States"]
us_jobs.to_csv("output/us_jobs.csv", index=False)

check = pd.read_csv("output/us_jobs.csv")
print(check.shape)
print(check["job_title"].head(3).tolist())`,
      },
      {
        type: 'p',
        text: '`index=False` stops pandas from adding an unnamed first column of row numbers. The index is useful inside Python, but another tool reading the CSV rarely wants it.',
      },
      { type: 'h', text: 'Excel workbooks' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Excel needs the openpyxl package',
        code: `columns = ["job_id", "job_title", "job_country", "salary_year_avg"]

jobs[columns].to_excel(
    "output/jobs.xlsx",
    sheet_name="Jobs",
    index=False,
    engine="openpyxl",
)

exported = pd.read_excel("output/jobs.xlsx", sheet_name="Jobs")
print(exported.shape)`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Excel needs a helper library',
        text: 'pandas does not read or write `.xlsx` files on its own. Install `openpyxl` with `pip install openpyxl`. In the browser lab it is installed on demand; CSV needs no extra package.',
      },
      {
        type: 'table',
        headers: ['Method', 'Writes', 'Best for'],
        rows: [
          ['`to_csv(path, index=False)`', 'Plain text, comma-separated', 'Large tables, pipelines, version control'],
          ['`to_excel(path, sheet_name=..., index=False)`', 'An `.xlsx` workbook', 'Sharing a small formatted table with stakeholders'],
          ['`to_json(path, orient="records")`', 'JSON text', 'APIs and nested exports'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Read the file back once',
        text: 'After exporting, load the file again and check its shape and a few values. This catches a wrong path, a lost column, or an accidental index before someone else finds it.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.9.1',
        title: 'Export to CSV',
        level: 1,
        prompt: 'Filter to `job_country == "United States"` and save the rows to `output/us_jobs.csv` with `index=False`. Print `Exported N rows`, then `File exists: True/False`.',
        starter: 'import os\n\n# jobs is already loaded\nus_jobs = ...\nus_jobs.to_csv(...)\nprint(...)\nprint(...)\n',
        hints: ['`us_jobs = jobs[jobs["job_country"] == "United States"]`.', 'Call `us_jobs.to_csv("output/us_jobs.csv", index=False)`.', 'Use `len(us_jobs)` and `os.path.exists("output/us_jobs.csv")`.'],
        solution: 'import os\n\nus_jobs = jobs[jobs["job_country"] == "United States"]\nus_jobs.to_csv("output/us_jobs.csv", index=False)\nprint(f"Exported {len(us_jobs)} rows")\nprint(f"File exists: {os.path.exists(\'output/us_jobs.csv\')}")',
        steps: ['The boolean filter keeps 25 US postings.', '`to_csv` writes the header and rows without the index column.', '`os.path.exists` confirms the file is in the lab’s output folder.'],
      },
      {
        id: '2.9.2',
        title: 'Filter and Export to CSV',
        level: 2,
        prompt: 'Keep postings that are work-from-home and have a non-missing `salary_year_avg`. Save `job_title`, `job_country`, and `salary_year_avg` to `output/remote_jobs.csv` with `index=False`. Read the file back; print the row count, then the first row as `job_title | job_country | salary` with salary formatted as a whole dollar amount.',
        starter: '# jobs is already loaded\nremote = jobs[...]\nremote[...].to_csv("output/remote_jobs.csv", index=False)\ncheck = pd.read_csv("output/remote_jobs.csv")\nprint(...)\nprint(...)\n',
        hints: ['Mask: `jobs["job_work_from_home"] & jobs["salary_year_avg"].notna()`.', 'After reading back, `first = check.iloc[0]`.', 'Print `f"{first[\'job_title\']} | {first[\'job_country\']} | {first[\'salary_year_avg\']:.0f}"` (adjust quoting as needed).'],
        solution: 'remote = jobs[jobs["job_work_from_home"] & jobs["salary_year_avg"].notna()]\nremote[["job_title", "job_country", "salary_year_avg"]].to_csv("output/remote_jobs.csv", index=False)\ncheck = pd.read_csv("output/remote_jobs.csv")\nprint(len(check))\nfirst = check.iloc[0]\nprint(f"{first[\'job_title\']} | {first[\'job_country\']} | {first[\'salary_year_avg\']:.0f}")',
        steps: ['Two conditions joined with `&` keep remote postings with disclosed pay.', 'Only three columns are exported; `index=False` keeps the CSV clean.', 'Reading the file back verifies the export; the first row is formatted with a whole-dollar salary.'],
      },
      {
        id: '2.9.3',
        title: 'Export to Excel',
        level: 3,
        prompt: 'Save the columns `job_id`, `job_title`, `job_country`, and `salary_year_avg` to `output/jobs.xlsx` in a sheet named `Jobs`, without the index. Read it back with `pd.read_excel` and print the shape, then the first job title.',
        starter: '# jobs is already loaded\ncolumns = ["job_id", "job_title", "job_country", "salary_year_avg"]\n# Export, read back, and print shape and first title\n',
        hints: ['`jobs[columns].to_excel("output/jobs.xlsx", sheet_name="Jobs", index=False)`.', '`exported = pd.read_excel("output/jobs.xlsx", sheet_name="Jobs")`.', 'Print `exported.shape` and `exported.loc[0, "job_title"]`.'],
        solution: 'columns = ["job_id", "job_title", "job_country", "salary_year_avg"]\njobs[columns].to_excel("output/jobs.xlsx", sheet_name="Jobs", index=False)\nexported = pd.read_excel("output/jobs.xlsx", sheet_name="Jobs")\nprint(exported.shape)\nprint(exported.loc[0, "job_title"])',
        steps: ['`to_excel` writes a workbook using the openpyxl engine.', 'Reading the sheet back returns a DataFrame with 72 rows and 4 columns.', 'The first row is the same posting that was first in the DataFrame.'],
      },
    ],
  },
  {
    id: 'applying-functions',
    part: 'part-3',
    title: 'pandas: applying functions',
    shortTitle: 'Applying functions',
    dek: 'Use the `.dt` accessor for dates and `.apply()` for custom rules — while keeping an eye on clarity and speed.',
    minutes: 16,
    source: 'Advanced · 2.10 Pandas Applying Functions',
    objectives: [
      'Format dates and calculate durations with the `.dt` accessor.',
      'Apply a custom function to a column with `.apply()`.',
      'Prefer vectorized pandas operations when they exist.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'pandas prefers **vectorized** operations: one method call works on the whole column at once. For dates, string formatting, arithmetic, and conditional labels, vectorized tools are fast and readable. When a rule is too custom for a built-in, `.apply()` runs a function row by row or value by value.',
      },
      { type: 'h', text: 'Dates and durations' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Format, subtract, and extract calendar parts',
        code: `reference = pd.Timestamp("2024-04-01")

jobs["posted_text"] = jobs["job_posted_date"].dt.strftime("%Y-%m-%d")
jobs["days_old"] = (reference - jobs["job_posted_date"]).dt.days

print(jobs["posted_text"].head(3).tolist())
print(jobs["days_old"].min(), jobs["days_old"].max())`,
      },
      { type: 'h', text: 'Custom rules with `.apply()`' },
      {
        type: 'code',
        lang: 'python',
        caption: 'A function is easier to test when it maps one input to one output',
        code: `def salary_band(salary):
    if pd.isna(salary):
        return "Unknown"
    if salary >= 150000:
        return "High"
    if salary >= 100000:
        return "Mid"
    return "Low"

jobs["salary_band"] = jobs["salary_year_avg"].apply(salary_band)
print(jobs["salary_band"].value_counts())`,
      },
      {
        type: 'table',
        headers: ['Tool', 'Works on', 'Best for'],
        rows: [
          ['`.dt.strftime(...)`', 'Datetime Series', 'Turning timestamps into formatted text'],
          ['`.dt.days`', 'Timedelta Series', 'Whole days between two dates'],
          ['`.map(dict_or_series)`', 'Series', 'Simple value replacement or lookup'],
          ['`.apply(func)`', 'Series or rows', 'Custom logic that a built-in cannot express'],
          ['`pd.cut(series, bins)`', 'Numeric Series', 'Fast numeric bands'],
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: '`apply` is convenient, not always fast',
        text: 'For large tables, a Python function called per row can be much slower than a vectorized pandas method. Start with built-ins such as `.dt`, `.str`, `.map`, `np.where`, or `pd.cut`; reach for `apply` when the rule truly needs it.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Test the function on one value first',
        text: 'Before applying a function to a column, call it on a few values by hand: `salary_band(85000)`, `salary_band(None)`. If it works alone, `.apply()` will behave predictably.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.10.1',
        title: 'Convert Date to String',
        level: 1,
        prompt: 'Create a column `posted_date_text` by formatting `job_posted_date` as `YYYY-MM-DD` strings. Print the first three values as a list.',
        starter: '# jobs is already loaded\njobs["posted_date_text"] = ...\nprint(...)\n',
        hints: ['Use `.dt.strftime("%Y-%m-%d")`.', 'Print `jobs["posted_date_text"].head(3).tolist()`.'],
        solution: 'jobs["posted_date_text"] = jobs["job_posted_date"].dt.strftime("%Y-%m-%d")\nprint(jobs["posted_date_text"].head(3).tolist())',
        steps: ['`.dt.strftime` formats every timestamp with the pattern `%Y-%m-%d`.', 'The result is a column of strings, not datetimes.', 'The first three strings are printed as a list.'],
      },
      {
        id: '2.10.2',
        title: 'Days Since Posted',
        level: 2,
        prompt: 'Relative to `2024-04-01`, calculate the number of days since each posting. Store it in `days_since_posted`. Print the minimum, the maximum, and the mean rounded to one decimal, each on its own line.',
        starter: '# jobs is already loaded\nreference = pd.Timestamp("2024-04-01")\njobs["days_since_posted"] = ...\nprint(...)\nprint(...)\nprint(...)\n',
        hints: ['Subtract the column from `reference`: `(reference - jobs["job_posted_date"]).dt.days`.', 'Use `.min()`, `.max()`, and `round(..., 1)` on the mean.'],
        solution: 'reference = pd.Timestamp("2024-04-01")\njobs["days_since_posted"] = (reference - jobs["job_posted_date"]).dt.days\nprint(int(jobs["days_since_posted"].min()))\nprint(int(jobs["days_since_posted"].max()))\nprint(round(jobs["days_since_posted"].mean(), 1))',
        steps: ['Subtracting two datetime Series gives a timedelta Series; `.dt.days` converts it to whole days.', 'The minimum is the most recently posted job and the maximum is the oldest.', 'The mean gives the typical age of a posting in the sample.'],
      },
      {
        id: '2.10.3',
        title: 'Salary Category',
        level: 3,
        prompt: 'Use `.apply()` with a function `salary_category(salary)` that returns `"Unknown"` for missing values, `"High"` for `>= 150000`, `"Mid"` for `>= 100000`, and `"Low"` otherwise. Store the result in `salary_category` and print value counts sorted by category name as a dictionary.',
        starter: '# jobs is already loaded\ndef salary_category(salary):\n    ...\n\njobs["salary_category"] = jobs["salary_year_avg"].apply(...)\nprint(...)\n',
        hints: ['Check `pd.isna(salary)` first; otherwise `None` will break the comparisons.', 'Return one of the four strings from each branch.', '`jobs["salary_category"].value_counts().sort_index().to_dict()` sorts alphabetically by category.'],
        solution: 'def salary_category(salary):\n    if pd.isna(salary):\n        return "Unknown"\n    if salary >= 150000:\n        return "High"\n    if salary >= 100000:\n        return "Mid"\n    return "Low"\n\njobs["salary_category"] = jobs["salary_year_avg"].apply(salary_category)\nprint(jobs["salary_category"].value_counts().sort_index().to_dict())',
        steps: ['`pd.isna` catches missing salaries before any numeric comparison.', 'The thresholds are checked from highest to lowest.', '`.apply` calls the function once per salary and stores the returned label.'],
      },
    ],
  },
  {
    id: 'explode',
    part: 'part-3',
    title: 'pandas: explode & skills',
    shortTitle: 'Explode & skills',
    dek: 'Turn a cell that holds a list into separate rows, then count, rank, and plot skills across postings.',
    minutes: 12,
    source: 'Advanced · 2.11 Pandas Explode; Exercise: Trending Skills',
    objectives: [
      'Split a delimited text column into a list.',
      'Use `explode` to turn one posting with many skills into many rows.',
      'Count, filter, and rank skills by demand and pay.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'In the jobs dataset, `job_skills` is a semicolon-separated string in one cell, such as `"Python;SQL;Spark"`. That is compact, but hard to count. To analyze skills one by one, split the string into a list, then **explode** the list so each skill gets its own row.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'From one text column to one row per skill',
        code: `exploded = jobs.copy()
exploded["skill"] = exploded["job_skills"].str.split(";")
exploded = exploded.explode("skill")
exploded["skill"] = exploded["skill"].str.strip()

print(exploded[["job_title", "skill"]].head(8))
print(exploded["skill"].value_counts().head(10))`,
      },
      {
        type: 'p',
        text: 'Every other column is duplicated for each skill in the list. That duplication is the point: now a posting that lists five skills contributes five rows, so counting rows counts mentions. Because one posting can mention several skills, use “share of postings mentioning the skill” rather than “share of all skill mentions” when you report demand.',
      },
      { type: 'h', text: 'Ranking skills by demand and pay' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Mention count and median salary for each skill',
        code: `skill_stats = (
    exploded.groupby("skill")["salary_year_avg"]
    .agg(["count", "median"])
    .rename(columns={"count": "postings", "median": "median_salary"})
    .query("postings >= 8")
    .sort_values("median_salary", ascending=False)
)
print(skill_stats.head(10))`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Explode, then aggregate, then plot',
        text: 'This three-step pattern powers the entire capstone project: split and explode the skill lists, compute counts or medians by skill, then draw a bar or scatter chart. Once it feels natural, a lot of text-in-cells data becomes easy to analyze.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Clean whitespace after splitting',
        text: '`"Python; SQL"` splits into `"Python"` and `" SQL"` with a leading space. Always apply `.str.strip()` after splitting or exploding, or your counts will treat the same skill as two different values.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Exercise: Trending Skills',
        text: 'The three labs below are the course’s “Trending Skills” exercise. The next chapters add charts for the same data, and the capstone revisits these exact operations.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.11.1',
        title: 'Bar Plot of Top Skills for Cloud Engineers',
        level: 2,
        prompt: 'Filter to Cloud Engineer postings. Split `job_skills` on `";"`, explode, count each skill, and draw a horizontal bar chart with the highest count at the top. Title it `Top Skills for Cloud Engineers`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Filter, split, explode, count, plot barh, title, show\n',
        hints: ['`cloud = jobs[jobs["job_title_short"] == "Cloud Engineer"].copy()`.', '`cloud["skill"] = cloud["job_skills"].str.split(";")`, then `skills = cloud.explode("skill")["skill"].str.strip().value_counts()`.', 'For a horizontal chart with the largest at the top, use `skills.sort_values().plot(kind="barh", ...)`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncloud = jobs[jobs["job_title_short"] == "Cloud Engineer"].copy()\ncloud["skill"] = cloud["job_skills"].str.split(";")\nskills = cloud.explode("skill")["skill"].str.strip().value_counts()\n\nfig, ax = plt.subplots(figsize=(7, 4.5))\nskills.sort_values().plot(kind="barh", color="#2f6f5e", ax=ax)\nax.set_title("Top Skills for Cloud Engineers", loc="left")\nax.set_xlabel("Postings mentioning the skill")\nplt.tight_layout()\nplt.show()',
        steps: ['Splitting turns each posting’s skill string into a list.', 'Exploding creates one row per skill, and `.str.strip()` cleans stray spaces.', '`value_counts()` counts mentions; sorting ascending before `barh` puts the largest bar at the top.'],
        checks: ['str\\.split', 'explode\\s*\\(', '\\.plot\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.11.2',
        title: 'Average Salary by Skill',
        level: 2,
        prompt: 'Drop postings with a missing yearly salary. Split and explode `job_skills` into one skill per row, clean whitespace, and keep skills mentioned at least 8 times. Compute count and median `salary_year_avg` per skill, sort by median descending (then count descending, then skill name), and print the top eight as tuples `(skill, count, median_salary)` with the median rounded to a whole dollar.',
        starter: '# jobs is already loaded\nexploded = jobs.dropna(subset=["salary_year_avg"]).copy()\nexploded["skill"] = ...\nexploded = exploded.explode("skill")\n# Aggregate, filter, sort, and print tuples\n',
        hints: ['`exploded["skill"] = exploded["skill"].str.strip()`.', '`stats = exploded.groupby("skill")["salary_year_avg"].agg(["count", "median"]).reset_index()`.', 'Filter `stats["count"] >= 8`, then sort by `["median", "count", "skill"]` with ascending `[False, False, True]`.', 'Build tuples with a list comprehension over `.iterrows()`.'],
        solution: 'exploded = jobs.dropna(subset=["salary_year_avg"]).copy()\nexploded["skill"] = exploded["job_skills"].str.split(";")\nexploded = exploded.explode("skill")\nexploded["skill"] = exploded["skill"].str.strip()\n\nstats = exploded.groupby("skill")["salary_year_avg"].agg(["count", "median"]).reset_index()\nstats = stats[stats["count"] >= 8].sort_values(["median", "count", "skill"], ascending=[False, False, True]).head(8)\nprint([(row["skill"], int(row["count"]), int(round(row["median"]))) for _, row in stats.iterrows()])',
        steps: ['Only postings with salary data contribute to pay estimates.', 'Exploding gives each skill its own row copied with that posting’s salary.', 'Grouping yields mention count and median pay; the filter removes rare skills whose medians would be noisy.'],
      },
      {
        id: '2.11.3',
        title: 'Unique Skills Count',
        level: 3,
        prompt: 'Explode `job_skills` across all postings and strip whitespace. Print the total number of unique skills, then a dictionary of the five least-mentioned skills sorted by count ascending and then skill name.',
        starter: '# jobs is already loaded\nskills = jobs["job_skills"].str.split(";").explode().str.strip()\ncounts = ...\nprint(...)\nprint(...)\n',
        hints: ['`counts = skills.value_counts()`.', 'The number of unique skills is `counts.size`.', 'For the lowest five, reset the index, sort by `["count", "skill"]`, take five, and convert to a dictionary.'],
        solution: 'skills = jobs["job_skills"].str.split(";").explode().str.strip()\ncounts = skills.value_counts()\nprint(counts.size)\nlowest = counts.rename_axis("skill").reset_index(name="count").sort_values(["count", "skill"]).head(5)\nprint(lowest.set_index("skill")["count"].to_dict())',
        steps: ['The exploded Series has one row per skill mention.', '`value_counts().size` counts distinct skill names.', 'Sorting by count and then name gives a stable “least-mentioned” list.'],
      },
    ],
  },
];
