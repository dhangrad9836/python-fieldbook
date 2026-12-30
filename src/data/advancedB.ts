import type { ChapterDraft } from './types';
import {
  DATASET_CONTEXT,
  DATASET_LABEL,
  MERGE_CONTEXT,
  MERGE_LABEL,
  CONCAT_CONTEXT,
  CONCAT_LABEL,
} from './contexts';

export const advancedB: ChapterDraft[] = [
  {
    id: 'pivot-tables',
    part: 'part-3',
    title: 'pandas: pivot tables',
    shortTitle: 'Pivot tables',
    dek: 'Reshape rows into a grid of groups: one dimension down the side, another across the top, a number in every cell.',
    minutes: 7,
    source: 'Advanced · 2.4 Pandas Pivot Tables',
    objectives: [
      'Build a pivot table with rows, columns, values, and an aggregation.',
      'Use `fill_value` to show empty combinations as zero.',
      'Compute several statistics in one pivot table.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **pivot table** summarizes data on a grid. Pick one column for the rows, another for the columns, and a numeric column to aggregate. Each cell holds the result for that pair of groups.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Count postings for each role in each country',
        code: `pivot = pd.pivot_table(
    jobs,
    index="job_title_short",
    columns="job_country",
    values="job_id",
    aggfunc="count",
    fill_value=0,
)
print(pivot.loc[["Data Engineer", "Data Analyst"], ["United States", "Germany", "India"]])`,
      },
      {
        type: 'table',
        headers: ['Parameter', 'Meaning'],
        rows: [
          ['`index`', 'Column whose values become the row labels'],
          ['`columns`', 'Column whose values become the column headers'],
          ['`values`', 'Column to summarize'],
          ['`aggfunc`', 'How to summarize: `"mean"`, `"sum"`, `"count"`, `"median"`, or a list'],
          ['`fill_value`', 'What to show when a row/column combination has no rows'],
          ['`margins=True`', 'Add an “All” row and column of totals'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Two statistics side by side',
        code: `stats = pd.pivot_table(
    jobs,
    index="job_title_short",
    values="salary_year_avg",
    aggfunc=["mean", "median"],
)
print(stats.round(0).head())`,
      },
      {
        type: 'p',
        text: 'A pivot table is a convenience on top of `groupby`. If the grid layout helps a reader compare groups, use `pivot_table`. If you need a flat table for more calculations or a merge, use `groupby` and `reset_index()`.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: '`count` counts non-missing values',
        text: 'Counting `job_id` with `aggfunc="count"` counts rows where `job_id` is not missing. For `salary_year_avg`, a count tells you how many postings actually disclosed pay. Use `fill_value=0` for combinations that never occur.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Keep row and column lists close',
        text: 'When you print selected rows from a pivot, save the row names and column names in short lists. The code becomes easier to change and the selection is obvious to a reviewer.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.4.1',
        title: 'Count Job Postings by Title and Country',
        level: 1,
        prompt: 'Create a pivot table counting `job_id` with rows `job_title_short`, columns `job_country`, and empty combinations as `0`. Print the rows `Data Engineer`, `Sr. Data Engineer`, `Data Analyst` for the columns `United States`, `Germany`, `United Kingdom`.',
        starter: '# jobs is already loaded\npivot = pd.pivot_table(...)\nrows = ["Data Engineer", "Sr. Data Engineer", "Data Analyst"]\ncols = ["United States", "Germany", "United Kingdom"]\nprint(pivot.loc[rows, cols])\n',
        hints: ['`pd.pivot_table(jobs, index="job_title_short", columns="job_country", values="job_id", aggfunc="count", fill_value=0)`.', '`.loc[rows, cols]` selects the sub-grid in the listed order.'],
        solution: 'pivot = pd.pivot_table(jobs, index="job_title_short", columns="job_country", values="job_id", aggfunc="count", fill_value=0)\nrows = ["Data Engineer", "Sr. Data Engineer", "Data Analyst"]\ncols = ["United States", "Germany", "United Kingdom"]\nprint(pivot.loc[rows, cols])',
        steps: ['`pivot_table` groups by role and country and counts non-missing job IDs.', '`fill_value=0` turns missing combinations into zero.', '`.loc[rows, cols]` prints only the 3×3 grid you need.'],
      },
      {
        id: '2.4.2',
        title: 'Salary Stats by Job Title',
        level: 2,
        prompt: 'Create a pivot table showing both the mean and median `salary_year_avg` by `job_title_short`. Print the rows for `Data Engineer`, `Data Analyst`, and `Data Scientist`, rounded to whole dollars.',
        starter: '# jobs is already loaded\nstats = pd.pivot_table(...)\nprint(...)\n',
        hints: ['Pass `values="salary_year_avg"` and `aggfunc=["mean", "median"]`.', 'Select the three row labels after building the pivot, then call `.round(0)` on the selected rows.'],
        solution: 'stats = pd.pivot_table(jobs, index="job_title_short", values="salary_year_avg", aggfunc=["mean", "median"])\nselected = stats.loc[["Data Engineer", "Data Analyst", "Data Scientist"]].round(0)\nprint(selected)',
        steps: ['A list for `aggfunc` creates one column per statistic.', 'Selecting the three roles and rounding gives a compact comparison.', 'Differences between the mean and median hint at skew in each role.'],
      },
      {
        id: '2.4.3',
        title: 'Sum Salary by Title and Country',
        level: 3,
        prompt: 'Create a pivot table summing `salary_year_avg` by `job_title_short` (rows) and `job_country` (columns), with missing combinations as `0`. Print the rows `Data Engineer`, `Data Scientist`, `Cloud Engineer` for the columns `United States` and `India`, rounded to whole dollars.',
        starter: '# jobs is already loaded\npivot = pd.pivot_table(...)\nrows = ["Data Engineer", "Data Scientist", "Cloud Engineer"]\ncols = ["United States", "India"]\nprint(...)\n',
        hints: ['Use `aggfunc="sum"` and `fill_value=0`.', 'Select with `.loc[rows, cols]`, then `.round(0)`.'],
        solution: 'pivot = pd.pivot_table(jobs, index="job_title_short", columns="job_country", values="salary_year_avg", aggfunc="sum", fill_value=0)\nrows = ["Data Engineer", "Data Scientist", "Cloud Engineer"]\ncols = ["United States", "India"]\nprint(pivot.loc[rows, cols].round(0))',
        steps: ['`aggfunc="sum"` adds disclosed salaries for each role-country pair.', '`fill_value=0` keeps combinations with no postings visible as zero.', '`.loc[rows, cols]` and `.round(0)` produce the requested compact grid.'],
      },
    ],
  },
  {
    id: 'index-management',
    part: 'part-3',
    title: 'pandas: index management',
    shortTitle: 'Index management',
    dek: 'The index is the table’s address book. Set it, reset it, sort it, and use it to look up rows by name.',
    minutes: 8,
    source: 'Advanced · 2.5 Pandas Index Management',
    objectives: [
      'Set a column as the index and look up rows by label.',
      'Reset an index, with or without keeping the old labels as a column.',
      'Sort by the index instead of by values.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Every DataFrame has an **index**: labels for its rows. By default they are integers `0, 1, 2, ...`. Setting a meaningful column as the index lets you find rows by ID or name with `.loc`.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Set, look up, reset, and sort an index',
        code: `indexed = jobs.set_index("job_id")
print(indexed.loc["JOB-001", ["job_title", "job_country"]])
print(indexed.index.name)  # job_id

back = indexed.reset_index()        # job_id returns as a normal column
dropped = indexed.reset_index(drop=True)  # job_id disappears

by_role = jobs.set_index("job_title_short").sort_index()
print(by_role.index[:3].tolist())`,
      },
      {
        type: 'table',
        headers: ['Operation', 'Code', 'Result'],
        rows: [
          ['Set index', '`jobs.set_index("job_id")`', 'New DataFrame; `job_id` moves to the index'],
          ['Lookup by label', '`.loc["JOB-001"]`', 'The row with that index label'],
          ['Reset index', '`.reset_index()`', 'Old labels become a column; numeric index returns'],
          ['Reset and drop', '`.reset_index(drop=True)`', 'Old labels are discarded'],
          ['Sort by index', '`.sort_index()`', 'Rows ordered by their labels'],
          ['Sort by values', '`.sort_values("salary_year_avg")`', 'Rows ordered by a column'],
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Index labels are not positions',
        text: 'After filtering, `.loc[0]` may not exist or may select several rows if labels repeat. Use `.iloc` for position, `.loc` for labels, and reset the index when you want a simple numbered table again.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Pivot tables come with an index',
        text: 'A pivot table’s row labels are its index. Calling `.reset_index()` turns them back into an ordinary column — which is often the first step before merging or exporting.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.5.1',
        title: 'Set Index and Display Rows',
        level: 1,
        prompt: 'Set `job_id` as the index. Use `.loc` to display the rows for `JOB-001`, `JOB-002`, and `JOB-003` with only the `job_title` and `job_country` columns.',
        starter: '# jobs is already loaded\nindexed = jobs.set_index("job_id")\nprint(indexed.loc[[...], [...]])',
        hints: ['Pass a list of labels as the first argument to `.loc`.', 'The second argument is `["job_title", "job_country"]`.'],
        solution: 'indexed = jobs.set_index("job_id")\nprint(indexed.loc[["JOB-001", "JOB-002", "JOB-003"], ["job_title", "job_country"]])',
        steps: ['`set_index("job_id")` moves the IDs into the row labels.', '`.loc` looks up the three labels and returns the chosen columns in the requested order.'],
      },
      {
        id: '2.5.2',
        title: 'Reset Index and Drop Existing',
        level: 2,
        prompt: 'Set `job_id` as the index, then reset it with `drop=True`. Print the name of the first column, the number of columns, and the first three job titles as a list.',
        starter: '# jobs is already loaded\nindexed = jobs.set_index("job_id")\nreset = indexed.reset_index(drop=True)\nprint(...)\nprint(...)\nprint(...)\n',
        hints: ['The original column order is preserved after dropping the index, so check `reset.columns[0]`.', '`len(reset.columns)` is the column count.', 'Use `reset["job_title"].head(3).tolist()`.'],
        solution: 'indexed = jobs.set_index("job_id")\nreset = indexed.reset_index(drop=True)\nprint(reset.columns[0])\nprint(len(reset.columns))\nprint(reset["job_title"].head(3).tolist())',
        steps: ['`drop=True` discards the old labels instead of turning them into a column.', 'Because `job_id` was moved to the index and then dropped, `job_title` is now the first column and there are 16 columns.', 'The three titles show the rows are still in their original order.'],
      },
      {
        id: '2.5.3',
        title: 'Sort Index',
        level: 2,
        prompt: 'Set `job_title_short` as the index, sort the index alphabetically, and print the first five index values as a list.',
        starter: '# jobs is already loaded\nindexed = jobs.set_index("job_title_short").sort_index()\nprint(...)\n',
        hints: ['`sort_index()` orders rows by their index labels.', 'Select the first five labels with `indexed.index[:5].tolist()`.'],
        solution: 'indexed = jobs.set_index("job_title_short").sort_index()\nprint(indexed.index[:5].tolist())',
        steps: ['`sort_index()` sorts alphabetically by role.', '`.index[:5].tolist()` returns the first five labels as a plain list.'],
      },
      {
        id: '2.5.4',
        title: 'Pivot Table Reset & Set Index',
        level: 2,
        prompt: 'Build a pivot table with rows `job_title_short`, columns `job_schedule_type`, values as the mean `salary_year_avg`, and no `fill_value`. Reset its index, then set `job_title_short` as the index again. Print the index name, then the mean salary for Data Engineer / Full-time formatted with commas and no decimals.',
        starter: '# jobs is already loaded\npivot = pd.pivot_table(...)\npivot = pivot.reset_index().set_index("job_title_short")\nprint(pivot.index.name)\nprint(...)\n',
        hints: ['Use `aggfunc="mean"` (or omit it, since mean is the default).', 'After resetting and setting the index, look up with `.loc["Data Engineer", "Full-time"]`.', 'Format the value with `f"{value:,.0f}"`.'],
        solution: 'pivot = pd.pivot_table(jobs, index="job_title_short", columns="job_schedule_type", values="salary_year_avg", aggfunc="mean")\npivot = pivot.reset_index().set_index("job_title_short")\nprint(pivot.index.name)\nprint(f"{pivot.loc[\'Data Engineer\', \'Full-time\']:,.0f}")',
        steps: ['The pivot has job titles as its index and schedule types as columns.', '`reset_index()` turns job titles into a column; `.set_index("job_title_short")` makes them the index again.', 'The lookup returns the mean salary for that pair, and the f-string formats it.'],
      },
    ],
  },
  {
    id: 'merging',
    part: 'part-3',
    title: 'pandas: merge DataFrames',
    shortTitle: 'Merging DataFrames',
    dek: 'Join tables on a shared key, like a spreadsheet VLOOKUP — but with explicit control over unmatched rows.',
    minutes: 10,
    source: 'Advanced · 2.7 Pandas Merge DataFrames',
    objectives: [
      'Merge two DataFrames on a shared key.',
      'Choose an inner, left, right, or outer join for the question.',
      'Check row counts after a merge to catch duplicates and missing matches.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Data rarely arrives in one table. A **merge** joins two tables by a shared key, such as a job title or a company name. Each row in the left table is matched with rows in the right table that have the same key.',
      },
      {
        type: 'table',
        headers: ['`how`', 'Keeps', 'Use when'],
        rows: [
          ['`"inner"`', 'Only keys present in both tables', 'You need complete pairs'],
          ['`"left"`', 'All rows from the left table', 'The left table is your main list; some details may be missing'],
          ['`"right"`', 'All rows from the right table', 'Rarely used; swap the tables and use left instead'],
          ['`"outer"`', 'All keys from both tables', 'You want to see unmatched rows on both sides'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A left merge, then a sanity check',
        code: `merged = us_jobs.merge(
    monthly_postings,
    on="job_title_short",
    how="inner",
    validate="many_to_many",
)

print(us_jobs.shape, monthly_postings.shape, merged.shape)
print(merged.head())`,
      },
      { type: 'h', text: 'Guard against silent row explosions' },
      {
        type: 'p',
        text: 'If the right table has more than one row for a key, each left row is repeated for every match. A 10-row table can become 50 rows without any error. Check `.shape` before and after, and use `validate=` to state the relationship you expect.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Helpful merge options',
        code: `# Keep an indicator column to see where each row came from
merged = left.merge(right, on="key", how="outer", indicator=True)
print(merged["_merge"].value_counts())

# Rename overlapping columns with suffixes
merged = left.merge(right, on="key", how="left", suffixes=("_jobs", "_salary"))`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Normalize the key first',
        text: 'A key that looks the same may differ by case or a trailing space. Trim text and standardize case before merging, and check how many keys fail to match. A sudden drop in row count after an inner join is a clue.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'A merge with no `on` is dangerous',
        text: 'If you leave out `on` and have no overlapping column to join on, pandas raises an error. If tables share several column names, pandas may join on all of them. Always name the key or keys explicitly.',
      },
    ],
    context: MERGE_CONTEXT,
    contextLabel: MERGE_LABEL,
    exercises: [
      {
        id: '2.7.1',
        title: 'Merge US Jobs and Monthly Postings',
        level: 1,
        prompt: 'Merge `us_jobs` with `monthly_postings` on `job_title_short` using an inner join. Print the merged row count, then the first three rows as tuples of `(job_title_short, us_postings, monthly_postings)`.',
        starter: '# us_jobs and monthly_postings are already loaded\nmerged = ...\nprint(len(merged))\nprint(...)\n',
        hints: ['`merged = us_jobs.merge(monthly_postings, on="job_title_short", how="inner")`.', 'Use `list(merged[["job_title_short", "us_postings", "monthly_postings"]].itertuples(index=False, name=None))[:3]`.'],
        solution: 'merged = us_jobs.merge(monthly_postings, on="job_title_short", how="inner")\nprint(len(merged))\nprint(list(merged[["job_title_short", "us_postings", "monthly_postings"]].itertuples(index=False, name=None))[:3])',
        steps: ['Each role in `us_jobs` matches every monthly row for that role.', 'The merged row count can therefore be much larger than either input.', '`itertuples(name=None)` gives plain tuple rows without the index.'],
      },
      {
        id: '2.7.2',
        title: 'Merge Non-Remote Jobs and Salary',
        level: 2,
        prompt: 'Merge `non_remote` with `salary_by_role` on `job_title_short` using a left join. Sort by `avg_salary` descending. Print one line per role: `Role: onsite=N, avg_salary=$X` with the salary as a whole dollar amount.',
        starter: '# non_remote and salary_by_role are already loaded\nmerged = ...\nfor row in merged.itertuples(index=False):\n    print(...)\n',
        hints: ['`non_remote.merge(salary_by_role, on="job_title_short", how="left").sort_values("avg_salary", ascending=False)`.', 'Fields are `row.job_title_short`, `row.onsite_postings`, and `row.avg_salary`.', 'Format the salary with `:,.0f` inside an f-string.'],
        solution: 'merged = non_remote.merge(salary_by_role, on="job_title_short", how="left").sort_values("avg_salary", ascending=False)\nfor row in merged.itertuples(index=False):\n    print(f"{row.job_title_short}: onsite={row.onsite_postings}, avg_salary=${row.avg_salary:,.0f}")',
        steps: ['A left join keeps every role in `non_remote`, even if a role has no salary data.', 'Sorting by the salary column puts the highest-paying role first.', '`itertuples` lets you read each column as an attribute.'],
      },
      {
        id: '2.7.3',
        title: 'Merge Company Salary and Remote Count',
        level: 2,
        prompt: 'Merge `company_remote` with `company_salary` on `company_name` using a left join. Sort by `avg_salary` descending, keep the top five, and print `company_name`, `onsite`, `remote`, and `avg_salary` as a table without the index (salary as whole dollars, missing salary as 0).',
        starter: '# company_remote and company_salary are already loaded\nmerged = ...\nprint(...)\n',
        hints: ['`company_remote.merge(company_salary, on="company_name", how="left")`.', 'Chain `.sort_values("avg_salary", ascending=False).head(5).copy()`.', 'Fill missing salary with `0`, convert to `int`, then use `.to_string(index=False)`.'],
        solution: 'merged = company_remote.merge(company_salary, on="company_name", how="left").sort_values("avg_salary", ascending=False).head(5).copy()\nmerged["avg_salary"] = merged["avg_salary"].fillna(0).astype(int)\nprint(merged[["company_name", "onsite", "remote", "avg_salary"]].to_string(index=False))',
        steps: ['`company_remote` already has one row per company with `onsite` and `remote` counts.', 'The left join attaches the average salary where one exists.', 'The top five by salary are printed as clean whole-dollar integers.'],
      },
    ],
  },
  {
    id: 'concat',
    part: 'part-3',
    title: 'pandas: concat DataFrames',
    shortTitle: 'Concat DataFrames',
    dek: 'Stack tables that share the same columns: more months, more regions, more rows — end to end.',
    minutes: 9,
    source: 'Advanced · 2.8 Pandas Concat DataFrames',
    objectives: [
      'Stack DataFrames vertically with `pd.concat`.',
      'Use `ignore_index=True` to rebuild a clean row index.',
      'Distinguish concatenation from merging.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**Concatenation** stacks rows from tables with the same columns. January postings plus February postings gives a two-month table. A **merge** is different: it matches rows side by side on a key. Concat adds more of the same thing; merge joins related things.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Stack two monthly extracts and reset the index',
        code: `combined = pd.concat([jan_jobs, feb_jobs], ignore_index=True)
print(combined.shape)
print(combined["job_country"].value_counts().head())

# Adding a label to each source before stacking
jan = jan_jobs.assign(month="2023-01")
feb = feb_jobs.assign(month="2023-02")
two_months = pd.concat([jan, feb], ignore_index=True)`,
      },
      {
        type: 'table',
        headers: ['Question', 'Use'],
        rows: [
          ['Same columns, more rows?', '`pd.concat([a, b], ignore_index=True)`'],
          ['Same rows, more columns?', '`pd.concat([a, b], axis=1)`'],
          ['Match rows on a key?', '`a.merge(b, on="key")`'],
          ['Track where each row came from?', '`pd.concat([a, b], keys=["jan", "feb"])`'],
        ],
      },
      {
        type: 'p',
        text: 'If the column sets differ, `concat` keeps the union of columns and fills missing cells with `NaN`. That is useful sometimes, but check `.shape` and missing values after stacking to make sure the tables really belonged together.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Repeated index labels',
        text: 'Without `ignore_index=True`, each source keeps its old index, so `0, 1, 2` can appear many times. Most later operations still work, but `.loc` lookups become confusing. Rebuild the index unless the old labels carry meaning.',
      },
    ],
    context: CONCAT_CONTEXT,
    contextLabel: CONCAT_LABEL,
    exercises: [
      {
        id: '2.8.1',
        title: 'Concat Job Postings',
        level: 1,
        prompt: 'Concatenate `jan_jobs` and `feb_jobs` vertically with `ignore_index=True`. Print the combined shape, then the posting counts by `job_country` as a dictionary.',
        starter: '# jan_jobs and feb_jobs are already loaded\ncombined = ...\nprint(combined.shape)\nprint(...)\n',
        hints: ['Use `pd.concat([jan_jobs, feb_jobs], ignore_index=True)`.', '`combined["job_country"].value_counts().to_dict()` gives the counts.'],
        solution: 'combined = pd.concat([jan_jobs, feb_jobs], ignore_index=True)\nprint(combined.shape)\nprint(combined["job_country"].value_counts().to_dict())',
        steps: ['`pd.concat` stacks the rows in the order given.', '`ignore_index=True` gives the combined table one clean 0-based index.', '`shape` and country counts confirm both extracts are present.'],
      },
      {
        id: '2.8.2',
        title: 'Concat Monthly Postings',
        level: 2,
        prompt: 'Concatenate `monthly_a` and `monthly_b` vertically with a fresh index, sort by `month`, and print the month-to-postings mapping as a dictionary.',
        starter: '# monthly_a and monthly_b are already loaded\nmonthly = ...\nprint(...)\n',
        hints: ['`pd.concat([monthly_a, monthly_b], ignore_index=True).sort_values("month")`.', 'Set `month` as the index, select `postings`, then `.to_dict()`.'],
        solution: 'monthly = pd.concat([monthly_a, monthly_b], ignore_index=True).sort_values("month")\nprint(monthly.set_index("month")["postings"].to_dict())',
        steps: ['`monthly_a` holds the first six months and `monthly_b` the rest.', 'Sorting by the month string puts periods in chronological order.', 'Setting `month` as the index creates the dictionary keys.'],
      },
      {
        id: '2.8.3',
        title: 'Concat Job Types',
        level: 2,
        prompt: 'Add a `job_type` column to `full_time_jobs`, `contractor_jobs`, and `part_time_jobs` with the labels `Full-time`, `Contractor`, and `Part-time`. Concatenate all three vertically with a fresh index, and print the counts per `job_type` as a dictionary sorted by job type.',
        starter: '# full_time_jobs, contractor_jobs, and part_time_jobs are already loaded\nfor frame, label in [...]:\n    frame["job_type"] = label\nall_jobs = ...\nprint(...)\n',
        hints: ['Label each frame before stacking: `frame["job_type"] = label`.', '`all_jobs = pd.concat([full_time_jobs, contractor_jobs, part_time_jobs], ignore_index=True)`.', '`all_jobs["job_type"].value_counts().sort_index().to_dict()`.'],
        solution: 'for frame, label in [(full_time_jobs, "Full-time"), (contractor_jobs, "Contractor"), (part_time_jobs, "Part-time")]:\n    frame["job_type"] = label\nall_jobs = pd.concat([full_time_jobs, contractor_jobs, part_time_jobs], ignore_index=True)\nprint(all_jobs["job_type"].value_counts().sort_index().to_dict())',
        steps: ['Each source table gets a column that records where its rows came from.', 'Stacking produces one table with all postings and a new index.', 'Counting `job_type` confirms the row total is preserved: 72 postings.'],
      },
    ],
  },
];
