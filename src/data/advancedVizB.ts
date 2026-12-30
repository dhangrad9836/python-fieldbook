import type { ChapterDraft } from './types';
import { DATASET_CONTEXT, DATASET_LABEL } from './contexts';

export const advancedVizB: ChapterDraft[] = [
  {
    id: 'histograms',
    part: 'part-3',
    title: 'matplotlib: histograms',
    shortTitle: 'Histograms',
    dek: 'See the shape of a numeric column: where values cluster, how wide they spread, and whether they lean.',
    minutes: 5,
    source: 'Advanced · 2.17 Matplotlib Histograms',
    objectives: [
      'Draw a histogram with a chosen number of bins.',
      'Compare the mean and median with vertical reference lines.',
      'Read skew and spread from a distribution.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **histogram** groups numeric values into intervals called **bins** and draws a bar for how many values fall in each bin. It answers a different question from a bar chart: not “which category is biggest?” but “where do the numbers cluster?”',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A salary distribution with mean and median marked',
        code: `salaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_year_avg"].dropna()

fig, ax = plt.subplots(figsize=(8, 4.5))
ax.hist(salaries, bins=8, color="#2f6f5e", edgecolor="white")
ax.axvline(salaries.mean(), color="#d9643a", linestyle="--", linewidth=1.8, label="Mean")
ax.axvline(salaries.median(), color="#e6b566", linestyle="--", linewidth=1.8, label="Median")
ax.set_title("Data Scientist Yearly Salaries")
ax.set_xlabel("Yearly salary (USD)")
ax.set_ylabel("Postings")
ax.legend()
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'table',
        headers: ['Pattern', 'What it looks like', 'What it suggests'],
        rows: [
          ['Symmetric', 'Bars mirror each other around the centre', 'Mean and median are close'],
          ['Right-skewed', 'A long tail of high values on the right', 'Mean is pulled above the median'],
          ['Left-skewed', 'A long tail of low values on the left', 'Mean is pulled below the median'],
          ['Two peaks', 'Two clusters separated by a dip', 'There may be two subgroups mixed together'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Bins change the story',
        text: 'Too few bins hide detail; too many bins make the chart look noisy. Start with 8–12 bins for a small dataset, then try a nearby number and see whether the overall shape stays the same.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Histogram vs. bar chart',
        text: 'Bar chart categories are separate labels (roles, countries). Histogram bins are adjacent ranges of one numeric variable (salary from 80k to 90k, 90k to 100k). That is why histogram bars touch.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.17.1',
        title: 'Data Scientist Hourly Salaries',
        level: 1,
        prompt: 'Filter Data Scientist postings with a non-missing `salary_hourly_avg`. Draw a histogram with 10 bins and white bar edges. Add dashed vertical lines for the mean and median, with a legend, and title it `Data Scientist Hourly Salaries`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Filter, hist(bins=10, edgecolor="white"), axvline mean and median, legend, title, show\n',
        hints: ['`salaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_hourly_avg"].dropna()`.', 'Use `ax.hist(salaries, bins=10, color="#2f6f5e", edgecolor="white")`.', 'Add `ax.axvline(salaries.mean(), linestyle="--", label="Mean", color="#d9643a")` and a second line for the median; then `ax.legend()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nsalaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_hourly_avg"].dropna()\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nax.hist(salaries, bins=10, color="#2f6f5e", edgecolor="white")\nax.axvline(salaries.mean(), color="#d9643a", linestyle="--", linewidth=1.8, label=f"Mean: ${salaries.mean():.2f}")\nax.axvline(salaries.median(), color="#e6b566", linestyle="--", linewidth=1.8, label=f"Median: ${salaries.median():.2f}")\nax.set_title("Data Scientist Hourly Salaries")\nax.set_xlabel("Hourly salary (USD)")\nax.set_ylabel("Postings")\nax.legend()\nplt.tight_layout()\nplt.show()',
        steps: ['The filtered Series holds only Data Scientist hourly salaries with values.', '`hist` counts values in ten equal-width ranges and draws touching bars.', 'Vertical lines mark the mean and median; where they separate, the distribution is skewed.'],
        checks: ['\\.hist\\s*\\(', 'axvline\\s*\\(', 'legend\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.17.2',
        title: 'Job Postings by Number of Skills',
        level: 2,
        prompt: 'Create a `num_skills` column by counting semicolon-separated skills in each posting. Draw a histogram of those counts with one bin per integer value and the title `Postings by Number of Skills`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\njobs["num_skills"] = ...\n# Histogram with integer-friendly bins, labels, and title\n',
        hints: ['Count skills with `jobs["job_skills"].str.split(";").str.len()`.', 'Build bins with `range(int(jobs["num_skills"].min()), int(jobs["num_skills"].max()) + 2)`.', 'Use `ax.hist(jobs["num_skills"], bins=bins, edgecolor="white", align="left")`.'],
        solution: 'import matplotlib.pyplot as plt\n\njobs["num_skills"] = jobs["job_skills"].str.split(";").str.len()\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nbins = range(int(jobs["num_skills"].min()), int(jobs["num_skills"].max()) + 2)\nax.hist(jobs["num_skills"], bins=bins, color="#2f6f5e", edgecolor="white", align="left")\nax.set_title("Postings by Number of Skills")\nax.set_xlabel("Skills listed per posting")\nax.set_ylabel("Number of postings")\nplt.tight_layout()\nplt.show()',
        steps: ['Splitting each skill string into a list and taking its length gives a small integer per posting.', 'The `range` creates one bin edge per integer so each bar covers exactly one skill count.', '`align="left"` places bars so integer values sit at clean tick positions.'],
        checks: ['str\\.split|str\\.count', '\\.hist\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.17.3',
        title: 'Data Engineer Salaries',
        level: 3,
        prompt: 'Filter Data Engineer postings with a non-missing `salary_year_avg`. Draw a histogram with 8 bins, add a dashed median line with a label in the legend, and title it `Data Engineer Yearly Salaries`. Label both axes.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Filter, hist(bins=8), median axvline, legend, labels, title, show\n',
        hints: ['`salaries = jobs.loc[jobs["job_title_short"] == "Data Engineer", "salary_year_avg"].dropna()`.', 'Format the median label with `f"Median: ${salaries.median():,.0f}"`.', 'Pass `label=` to `axvline` and call `ax.legend()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nsalaries = jobs.loc[jobs["job_title_short"] == "Data Engineer", "salary_year_avg"].dropna()\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nax.hist(salaries, bins=8, color="#e6b566", edgecolor="white")\nax.axvline(salaries.median(), color="#d9643a", linestyle="--", linewidth=1.8, label=f"Median: ${salaries.median():,.0f}")\nax.set_title("Data Engineer Yearly Salaries")\nax.set_xlabel("Yearly salary (USD)")\nax.set_ylabel("Postings")\nax.legend()\nplt.tight_layout()\nplt.show()',
        steps: ['The filtered Series contains only disclosed Data Engineer yearly salaries.', 'Eight bins summarize the distribution without hiding its overall shape.', 'The dashed median line gives a typical value that is not dragged by extreme salaries.'],
        checks: ['\\.hist\\s*\\(', 'axvline\\s*\\(', 'legend\\s*\\(', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'box-plots',
    part: 'part-3',
    title: 'matplotlib: box plots',
    shortTitle: 'Box plots',
    dek: 'Compare medians and spread across groups with a compact five-number summary.',
    minutes: 11,
    source: 'Advanced · 2.18 Matplotlib Box Plots; Exercise: Skill Pay Analysis',
    objectives: [
      'Read the median, quartiles, whiskers, and outliers of a box plot.',
      'Draw a box plot for one group and for several groups.',
      'Compare distributions across schedules and countries.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **box plot** summarizes a numeric distribution with five numbers. The box runs from the first quartile (25th percentile) to the third quartile (75th). The line inside is the median. The whiskers reach most of the remaining data, and points beyond them are flagged as potential outliers.',
      },
      {
        type: 'table',
        headers: ['Part', 'Meaning'],
        rows: [
          ['Middle line', 'Median: half the values are above, half below'],
          ['Box edges', 'Q1 and Q3: the middle 50% of values'],
          ['Box height', 'Interquartile range (IQR): a robust measure of spread'],
          ['Whiskers', 'Usually extend to 1.5 × IQR beyond each box edge'],
          ['Separate points', 'Values outside the whiskers; worth a look, not automatically errors'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Comparing several groups with one box plot',
        code: `data = [group["salary_year_avg"].dropna().values for _, group in jobs.groupby("job_title_short")]
roles = sorted(jobs["job_title_short"].unique())

fig, ax = plt.subplots(figsize=(9, 4.8))
ax.boxplot(
    data,
    patch_artist=True,
    boxprops={"facecolor": "#d7e8df", "edgecolor": "#2f6f5e"},
    medianprops={"color": "#d9643a", "linewidth": 2},
)
ax.set_xticks(range(1, len(roles) + 1))
ax.set_xticklabels(roles, rotation=25, ha="right")
ax.set_title("Yearly Salary by Role")
ax.set_ylabel("Yearly salary (USD)")
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Use box plots for comparison, histograms for shape',
        text: 'A box plot makes it easy to compare median and spread across many groups. It hides whether a distribution has two peaks, though. If the shape matters, pair a box plot with a histogram or a strip of points.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Exercise: Skill Pay Analysis',
        text: 'The original course includes a skill-pay exercise video here. In this fieldbook, the three box plot labs and the next chapter’s capstone work apply the same idea: compare pay across groups before recommending what to learn.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.18.1',
        title: 'Data Scientist Hourly Salary Box Plot',
        level: 1,
        prompt: 'Filter Data Scientist postings with a non-missing `salary_hourly_avg`. Draw a single vertical box plot, title it `Data Scientist Hourly Salary`, label the y-axis `Hourly salary (USD)`, and add a light grid on the y-axis.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Filter, boxplot, label, grid, show\n',
        hints: ['`salaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_hourly_avg"].dropna()`.', 'Use `ax.boxplot(salaries.values, patch_artist=True, medianprops={"color": "#d9643a"})`.', 'Add `ax.grid(axis="y", alpha=0.25)` and `ax.set_xticks([])` to hide the meaningless x tick.'],
        solution: 'import matplotlib.pyplot as plt\n\nsalaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_hourly_avg"].dropna()\n\nfig, ax = plt.subplots(figsize=(5.5, 4.5))\nax.boxplot(salaries.values, patch_artist=True, widths=0.45, boxprops={"facecolor": "#d7e8df"}, medianprops={"color": "#d9643a", "linewidth": 2})\nax.set_title("Data Scientist Hourly Salary")\nax.set_ylabel("Hourly salary (USD)")\nax.grid(axis="y", alpha=0.25)\nax.set_xticks([])\nplt.tight_layout()\nplt.show()',
        steps: ['Passing the non-missing hourly salaries to `ax.boxplot` draws a single box.', 'The orange median line stands out against the pale box.', 'A y-axis grid makes the quartile positions easier to estimate.'],
        checks: ['\\.boxplot\\s*\\(', 'set_title\\s*\\(', 'set_ylabel\\s*\\('],
      },
      {
        id: '2.18.2',
        title: 'Comparison of Hourly Salaries for Data Analyst',
        level: 2,
        prompt: 'Filter to Data Analyst postings with a non-missing `salary_hourly_avg`. Build one array per `job_schedule_type`, draw side-by-side box plots with the schedule names as x tick labels, and title it `Data Analyst Hourly Salaries by Schedule`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\nanalyst = jobs[(jobs["job_title_short"] == "Data Analyst") & jobs["salary_hourly_avg"].notna()]\n# Group by schedule, build arrays, boxplot, set tick labels, title, show\n',
        hints: ['`schedules = sorted(analyst["job_schedule_type"].unique())`.', '`data = [analyst.loc[analyst["job_schedule_type"] == s, "salary_hourly_avg"].values for s in schedules]`.', 'After `ax.boxplot(data, patch_artist=True)`, use `ax.set_xticks(range(1, len(schedules) + 1))` and `ax.set_xticklabels(schedules)`.'],
        solution: 'import matplotlib.pyplot as plt\n\nanalyst = jobs[(jobs["job_title_short"] == "Data Analyst") & jobs["salary_hourly_avg"].notna()]\nschedules = sorted(analyst["job_schedule_type"].unique())\ndata = [analyst.loc[analyst["job_schedule_type"] == s, "salary_hourly_avg"].values for s in schedules]\n\nfig, ax = plt.subplots(figsize=(7, 4.5))\nax.boxplot(data, patch_artist=True, medianprops={"color": "#d9643a"})\nax.set_xticks(range(1, len(schedules) + 1))\nax.set_xticklabels(schedules)\nax.set_title("Data Analyst Hourly Salaries by Schedule")\nax.set_ylabel("Hourly salary (USD)")\nplt.tight_layout()\nplt.show()',
        steps: ['One numeric array is collected for each schedule type.', '`boxplot` draws the boxes in the same order as the arrays.', '`set_xticks` and `set_xticklabels` name each box so the comparison is readable.'],
        checks: ['\\.boxplot\\s*\\(', 'set_xticklabels\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.18.3',
        title: 'Comparison of Hourly Salaries in Canada',
        level: 3,
        prompt: 'Filter to Canada postings with a non-missing `salary_hourly_avg`. Keep roles with at least two such salaries. Draw a box plot per role, label the x ticks with the role names (rotated for readability), and title it `Hourly Salaries in Canada by Role`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\ncanada = jobs[(jobs["job_country"] == "Canada") & jobs["salary_hourly_avg"].notna()]\n# Keep roles with >= 2 rows, build arrays, boxplot, tick labels, title, show\n',
        hints: ['`counts = canada["job_title_short"].value_counts()` then `roles = sorted(counts[counts >= 2].index)`.', 'Build arrays with `canada.loc[canada["job_title_short"] == role, "salary_hourly_avg"].values`.', 'Use `ax.set_xticklabels(roles, rotation=25, ha="right")`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncanada = jobs[(jobs["job_country"] == "Canada") & jobs["salary_hourly_avg"].notna()]\ncounts = canada["job_title_short"].value_counts()\nroles = sorted(counts[counts >= 2].index)\ndata = [canada.loc[canada["job_title_short"] == role, "salary_hourly_avg"].values for role in roles]\n\nfig, ax = plt.subplots(figsize=(9, 4.8))\nax.boxplot(data, patch_artist=True, boxprops={"facecolor": "#d7e8df"}, medianprops={"color": "#d9643a", "linewidth": 2})\nax.set_xticks(range(1, len(roles) + 1))\nax.set_xticklabels(roles, rotation=25, ha="right")\nax.set_title("Hourly Salaries in Canada by Role")\nax.set_ylabel("Hourly salary (USD)")\nplt.tight_layout()\nplt.show()',
        steps: ['Counting roles and keeping those with at least two salaries avoids drawing a box from a single point.', 'Arrays are built in the same sorted role order as the tick labels.', 'Rotation keeps the role names from overlapping under the boxes.'],
        checks: ['\\.boxplot\\s*\\(', 'set_xticklabels\\s*\\(', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'seaborn',
    part: 'part-3',
    title: 'seaborn: introduction',
    shortTitle: 'Seaborn',
    dek: 'A higher-level plotting library for statistical charts. Less code, tidy defaults, and a clean path from pandas DataFrames.',
    minutes: 14,
    source: 'Advanced · 2.20 Seaborn Intro',
    objectives: [
      'Plot bars, histograms, and box plots from a DataFrame with seaborn.',
      'Use `sns.set_theme()` for consistent styling.',
      'Recognize how seaborn relates to matplotlib.',
    ],
    blocks: [
      {
        type: 'p',
        text: '**seaborn** is built on top of matplotlib and works directly with pandas DataFrames. Instead of passing arrays, you name columns: `x="job_title_short"`, `y="salary_year_avg"`. That makes statistical charts shorter and often better-looking by default.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A seaborn bar plot names columns instead of arrays',
        code: `import matplotlib.pyplot as plt
import seaborn as sns

sns.set_theme(style="whitegrid")

top = (
    jobs["company_name"].value_counts().head(8)
    .rename_axis("company_name").reset_index(name="postings")
)

fig, ax = plt.subplots(figsize=(9, 4.5))
sns.barplot(data=top, x="company_name", y="postings", color="#2f6f5e", ax=ax)
ax.set_title("Top Companies by Job Postings", loc="left")
ax.tick_params(axis="x", rotation=35)
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'table',
        headers: ['seaborn function', 'Chart', 'Data shape'],
        rows: [
          ['`sns.barplot(data=df, x=..., y=...)`', 'Bar chart of a numeric value per category', 'One row per category, or raw rows with estimator'],
          ['`sns.histplot(data=..., x=..., bins=..., kde=True)`', 'Histogram or density', 'One row per observation'],
          ['`sns.boxplot(data=df, x=..., y=...)`', 'Box plot by group', 'One row per observation with a group column'],
          ['`sns.scatterplot(data=df, x=..., y=..., hue=...)`', 'Scatter with colour groups', 'One row per point'],
          ['`sns.set_theme(style="whitegrid")`', 'Sets a consistent look', 'Call once near the top of the notebook'],
        ],
      },
      {
        type: 'p',
        text: 'seaborn returns matplotlib axes too, so everything you learned about titles, labels, rotation, and layouts still applies. Use seaborn for quick statistical charts, and drop back to matplotlib when you need precise control.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'seaborn in the browser lab',
        text: 'The browser installs seaborn on your first seaborn run, so that first chart can take a few extra seconds. In your own environment, run `pip install seaborn`.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Know what the bar height means',
        text: 'With raw data, `sns.barplot` shows the mean by default and adds a confidence interval. If your table already contains counts or medians, pass those values so seaborn does not average an average.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.20.1',
        title: 'Top Companies Bar Plot',
        level: 1,
        prompt: 'Take the eight companies with the most postings. Use `sns.barplot` to draw a bar chart of posting count by company, rotate the x tick labels, and title it `Top Companies by Job Postings`.',
        starter: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# jobs is already loaded\n# Build a counts frame with columns company_name and postings, then sns.barplot\n',
        hints: ['`top = jobs["company_name"].value_counts().head(8).rename_axis("company_name").reset_index(name="postings")`.', '`sns.barplot(data=top, x="company_name", y="postings", color="#2f6f5e", ax=ax)`.', 'Rotate labels with `ax.tick_params(axis="x", rotation=35)`.'],
        solution: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\nsns.set_theme(style="whitegrid")\ntop = jobs["company_name"].value_counts().head(8).rename_axis("company_name").reset_index(name="postings")\n\nfig, ax = plt.subplots(figsize=(9, 4.5))\nsns.barplot(data=top, x="company_name", y="postings", color="#2f6f5e", ax=ax)\nax.set_title("Top Companies by Job Postings", loc="left")\nax.set_xlabel("Company")\nax.set_ylabel("Postings")\nax.tick_params(axis="x", rotation=35)\nplt.tight_layout()\nplt.show()',
        steps: ['`value_counts().head(8)` produces the companies and counts; `reset_index` turns them into columns for seaborn.', '`sns.barplot` maps `company_name` to x and `postings` to bar height.', 'Rotation keeps the company names readable.'],
        checks: ['sns\\.barplot\\s*\\(', 'set_title\\s*\\(', 'tick_params\\s*\\(|set_xticklabels\\s*\\('],
      },
      {
        id: '2.20.2',
        title: 'Data Scientist Salary Histogram',
        level: 2,
        prompt: 'Filter Data Scientist postings with a non-missing `salary_year_avg`. Draw a seaborn histogram with 8 bins and a KDE curve, and title it `Data Scientist Yearly Salary Distribution`.',
        starter: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# jobs is already loaded\n# Filter, sns.histplot(x=salaries, bins=8, kde=True), title, show\n',
        hints: ['`salaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_year_avg"].dropna()`.', '`sns.histplot(x=salaries, bins=8, kde=True, color="#2f6f5e", ax=ax)`.', 'Use `ax.set_title(..., loc="left")`.'],
        solution: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\nsns.set_theme(style="whitegrid")\nsalaries = jobs.loc[jobs["job_title_short"] == "Data Scientist", "salary_year_avg"].dropna()\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nsns.histplot(x=salaries, bins=8, kde=True, color="#2f6f5e", ax=ax)\nax.set_title("Data Scientist Yearly Salary Distribution", loc="left")\nax.set_xlabel("Yearly salary (USD)")\nax.set_ylabel("Postings")\nplt.tight_layout()\nplt.show()',
        steps: ['`histplot` counts values into eight bins just like `ax.hist`.', '`kde=True` overlays a smoothed density curve to show the overall shape.', 'The title and axis labels make the chart readable outside the notebook.'],
        checks: ['sns\\.histplot\\s*\\(', 'kde\\s*=\\s*True', 'set_title\\s*\\('],
      },
      {
        id: '2.20.3',
        title: 'Data Roles Salary Box Plot',
        level: 2,
        prompt: 'Keep the five most common `job_title_short` roles and postings with a non-missing `salary_year_avg`. Draw a seaborn box plot of yearly salary by role, rotate x labels, and title it `Yearly Salary by Data Role`.',
        starter: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# jobs is already loaded\n# Keep top 5 roles, filter salary, sns.boxplot(data=..., x=..., y=...), title, show\n',
        hints: ['`roles = jobs["job_title_short"].value_counts().head(5).index`.', '`subset = jobs[jobs["job_title_short"].isin(roles) & jobs["salary_year_avg"].notna()]`.', '`sns.boxplot(data=subset, x="job_title_short", y="salary_year_avg", color="#8fc1ad", ax=ax)`.'],
        solution: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\nsns.set_theme(style="whitegrid")\nroles = jobs["job_title_short"].value_counts().head(5).index\nsubset = jobs[jobs["job_title_short"].isin(roles) & jobs["salary_year_avg"].notna()]\n\nfig, ax = plt.subplots(figsize=(9, 4.8))\nsns.boxplot(data=subset, x="job_title_short", y="salary_year_avg", color="#8fc1ad", ax=ax)\nax.set_title("Yearly Salary by Data Role", loc="left")\nax.set_xlabel("Role")\nax.set_ylabel("Yearly salary (USD)")\nax.tick_params(axis="x", rotation=20)\nplt.tight_layout()\nplt.show()',
        steps: ['`value_counts().head(5).index` selects the five roles with the most postings.', 'The filter keeps only rows for those roles that disclose yearly salary.', '`sns.boxplot` reads the group column from `x` and the numeric column from `y`, drawing one box per role.'],
        checks: ['sns\\.boxplot\\s*\\(', 'set_title\\s*\\(', 'tick_params\\s*\\(|set_xticklabels\\s*\\('],
      },
      {
        id: '2.20.4',
        title: 'Salary Distribution for United States',
        level: 2,
        prompt: 'Filter to United States postings with a non-missing `salary_year_avg`. Draw a seaborn histogram with 10 bins and a KDE curve, and title it `Salary Distribution for United States`.',
        starter: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# jobs is already loaded\n# Filter US salaries, sns.histplot(x=..., bins=10, kde=True), title, show\n',
        hints: ['Mask: `(jobs["job_country"] == "United States") & jobs["salary_year_avg"].notna()`.', 'Select `salary_year_avg` and pass it as `x=salaries`.', 'Use `kde=True` and `bins=10`.'],
        solution: 'import matplotlib.pyplot as plt\nimport seaborn as sns\n\nsns.set_theme(style="whitegrid")\nus_salaries = jobs.loc[(jobs["job_country"] == "United States") & jobs["salary_year_avg"].notna(), "salary_year_avg"]\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nsns.histplot(x=us_salaries, bins=10, kde=True, color="#d9643a", ax=ax)\nax.set_title("Salary Distribution for United States", loc="left")\nax.set_xlabel("Yearly salary (USD)")\nax.set_ylabel("Postings")\nplt.tight_layout()\nplt.show()',
        steps: ['Two conditions joined with `&` keep US postings with disclosed salary.', '`sns.histplot` groups the salaries into ten bins and adds a smooth density curve.', 'The chart shows whether US pay clusters around one level or has a long high-pay tail.'],
        checks: ['sns\\.histplot\\s*\\(', 'kde\\s*=\\s*True', 'set_title\\s*\\('],
      },
    ],
  },
];
