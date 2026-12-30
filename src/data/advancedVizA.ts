import type { ChapterDraft } from './types';
import { DATASET_CONTEXT, DATASET_LABEL } from './contexts';

export const advancedVizA: ChapterDraft[] = [
  {
    id: 'formatting-charts',
    part: 'part-3',
    title: 'matplotlib: format charts',
    shortTitle: 'Formatting charts',
    dek: 'Put several charts side by side with subplots and keep the layout calm, aligned, and easy to compare.',
    minutes: 13,
    source: 'Advanced · 2.13 Matplotlib Format Charts',
    objectives: [
      'Create a grid of subplots with `plt.subplots`.',
      'Draw a different summary in each panel.',
      'Align titles, labels, and spacing with `tight_layout` and `suptitle`.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A single chart answers one question. A **small multiple** — several charts in one figure — lets a reader compare answers side by side. `plt.subplots(rows, cols)` creates a grid of axes that share one figure.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'One row, two panels',
        code: `fig, axes = plt.subplots(1, 2, figsize=(10, 4))

schedule = jobs["job_schedule_type"].value_counts()
axes[0].bar(schedule.index, schedule.values, color="#2f6f5e")
axes[0].set_title("Postings by Schedule")
axes[0].tick_params(axis="x", rotation=25)

remote = jobs["job_work_from_home"].map({True: "Remote", False: "On-site"}).value_counts()
axes[1].bar(remote.index, remote.values, color="#d9643a")
axes[1].set_title("Postings by Work Setting")

plt.tight_layout()
plt.show()`,
      },
      {
        type: 'table',
        headers: ['Shape of `axes`', 'How to use it'],
        rows: [
          ['`1 × 2` or `2 × 1`', '`axes[0]`, `axes[1]`'],
          ['`2 × 2` or larger', '`axes[row, col]` or loop over `axes.flat`'],
          ['One panel', '`fig, ax = plt.subplots()` gives a single `ax` directly'],
        ],
      },
      {
        type: 'p',
        text: 'For a 2×2 grid, `zip(axes.flat, roles)` pairs each panel with one role. That keeps the code short and makes it easy to change the number of panels later.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Looping over a 2×2 grid',
        code: `roles = ["Data Engineer", "Data Analyst", "Data Scientist", "Cloud Engineer"]
fig, axes = plt.subplots(2, 2, figsize=(11, 8))

for ax, role in zip(axes.flat, roles):
    counts = (
        jobs.loc[jobs["job_title_short"] == role, "job_skills"]
        .str.split(";").explode().str.strip()
        .value_counts().head(5).sort_values()
    )
    ax.barh(counts.index, counts.values, color="#2f6f5e")
    ax.set_title(f"Top skills: {role}")

fig.suptitle("Top skills by role", fontsize=15)
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Same colour, same meaning',
        text: 'When panels show the same kind of measure, use the same colour. Use a different colour only when it carries meaning. A reader should never wonder why one panel is green and another is orange.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'About the “code needed” notes',
        text: 'The original course marks sections where you should type along. Treat the labs below the same way: type the solution structure yourself, run it, and change one panel before moving on.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.13.1',
        title: 'Subplots with Bar Charts',
        level: 1,
        prompt: 'Create a 1×2 figure. The left panel is a bar chart of postings by `job_schedule_type`; the right panel is a bar chart by work setting, using the labels `On-site` and `Remote`. Give each panel a clear title.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Create fig, axes = plt.subplots(1, 2, figsize=(10, 4)) and fill both panels\n',
        hints: ['`schedule = jobs["job_schedule_type"].value_counts()`.', 'Map the boolean column to labels: `jobs["job_work_from_home"].map({True: "Remote", False: "On-site"}).value_counts()`.', 'Use `axes[0].bar(...)`, `axes[0].set_title(...)`, and the same for `axes[1]`.'],
        solution: 'import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\n\nschedule = jobs["job_schedule_type"].value_counts()\naxes[0].bar(schedule.index, schedule.values, color="#2f6f5e")\naxes[0].set_title("Postings by Schedule")\naxes[0].tick_params(axis="x", rotation=25)\n\nremote = jobs["job_work_from_home"].map({True: "Remote", False: "On-site"}).value_counts()\naxes[1].bar(remote.index, remote.values, color="#d9643a")\naxes[1].set_title("Postings by Work Setting")\n\nplt.tight_layout()\nplt.show()',
        steps: ['`plt.subplots(1, 2)` returns a figure and an array of two axes.', 'Each panel gets its own summary and bar chart.', '`tight_layout()` stops labels from overlapping between panels.'],
        checks: ['subplots\\s*\\(', '\\.bar\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.13.2',
        title: 'Subplots with Job Titles by Schedule',
        level: 2,
        prompt: 'Create a 1×2 figure. The left panel shows the top five `job_title_short` values for `Full-time` postings; the right shows the top five for `Contractor` postings. Use horizontal bars on both and title each panel.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Loop over axes and ["Full-time", "Contractor"]\n',
        hints: ['`for ax, schedule in zip(axes, ["Full-time", "Contractor"]):`.', 'Filter with `jobs["job_schedule_type"] == schedule`, count `job_title_short`, keep `.head(5).sort_values()`.', 'Draw with `ax.barh(counts.index, counts.values)` and set a title.'],
        solution: 'import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(1, 2, figsize=(11, 4.5))\n\nfor ax, schedule in zip(axes, ["Full-time", "Contractor"]):\n    counts = jobs.loc[jobs["job_schedule_type"] == schedule, "job_title_short"].value_counts().head(5).sort_values()\n    ax.barh(counts.index, counts.values, color="#2f6f5e" if schedule == "Full-time" else "#d9643a")\n    ax.set_title(f"Top Roles: {schedule}")\n    ax.set_xlabel("Postings")\n\nplt.tight_layout()\nplt.show()',
        steps: ['`zip(axes, schedules)` pairs each panel with a schedule label.', 'Sorting ascending before `barh` puts the most common role at the top of each panel.', 'Both panels use the same bar shape, so the reader can compare them directly.'],
        checks: ['subplots\\s*\\(', '\\.barh\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.13.3',
        title: 'Top Skills for Job Roles Subplots',
        level: 3,
        prompt: 'Create a 2×2 grid of horizontal bar charts for `Data Engineer`, `Data Analyst`, `Data Scientist`, and `Cloud Engineer`. Each panel shows that role’s top five skills after splitting and exploding `job_skills`. Title every panel and add the figure title `Top Skills by Role`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\nroles = ["Data Engineer", "Data Analyst", "Data Scientist", "Cloud Engineer"]\n# Create 2x2 subplots, loop over axes.flat and roles, draw top 5 skills, add suptitle\n',
        hints: ['For each role: `jobs.loc[jobs["job_title_short"] == role, "job_skills"].str.split(";").explode().str.strip().value_counts().head(5).sort_values()`.', 'Use `ax.barh(counts.index, counts.values)` and `ax.set_title(f"Top skills: {role}")`.', 'Finish with `fig.suptitle("Top Skills by Role", fontsize=15)` and `plt.tight_layout()`.'],
        solution: 'import matplotlib.pyplot as plt\n\nroles = ["Data Engineer", "Data Analyst", "Data Scientist", "Cloud Engineer"]\nfig, axes = plt.subplots(2, 2, figsize=(11, 8))\n\nfor ax, role in zip(axes.flat, roles):\n    counts = jobs.loc[jobs["job_title_short"] == role, "job_skills"].str.split(";").explode().str.strip().value_counts().head(5).sort_values()\n    ax.barh(counts.index, counts.values, color="#2f6f5e")\n    ax.set_title(f"Top Skills: {role}", loc="left")\n    ax.set_xlabel("Postings")\n\nfig.suptitle("Top Skills by Role", fontsize=15)\nplt.tight_layout()\nplt.show()',
        steps: ['`axes.flat` turns the 2×2 axes array into a single sequence for looping.', 'For each role, the skill lists are split, exploded, stripped, counted, and sorted for a horizontal chart.', '`fig.suptitle` names the whole figure; `tight_layout` keeps the eight axis labels inside the image.'],
        checks: ['subplots\\s*\\(', 'str\\.split', 'explode\\s*\\(', '\\.barh\\s*\\(', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'pie-plots',
    part: 'part-3',
    title: 'matplotlib: pie plots',
    shortTitle: 'Pie plots',
    dek: 'Show parts of a whole with a pie or donut — for a few categories where the message is “how much of the total?”',
    minutes: 10,
    source: 'Advanced · 2.14 Matplotlib Pie Plots',
    objectives: [
      'Draw a pie chart with labels and percentages.',
      'Map boolean categories to readable labels.',
      'Know when a bar chart is the better choice.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **pie chart** divides a circle into slices proportional to each category’s share of the total. It answers one question well: *what part of the whole is each group?*',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A pie chart with readable labels and percentages',
        code: `counts = jobs["job_schedule_type"].value_counts()

fig, ax = plt.subplots(figsize=(6, 6))
ax.pie(
    counts.values,
    labels=counts.index,
    autopct="%1.1f%%",
    startangle=90,
    colors=["#2f6f5e", "#e6b566", "#d9643a", "#3f6fa8"],
)
ax.set_title("Job Postings by Schedule Type")
plt.show()`,
      },
      {
        type: 'table',
        headers: ['Argument', 'What it does'],
        rows: [
          ['`counts.values`', 'Slice sizes'],
          ['`labels=...`', 'Names placed around the circle'],
          ['`autopct="%1.1f%%"`', 'Shows each share as a percentage with one decimal'],
          ['`startangle=90`', 'Starts the first slice at the top'],
          ['`wedgeprops={"width": 0.4}`', 'Turns the pie into a donut'],
          ['`explode=[0.05, 0, ...]`', 'Pulls a slice slightly away from the centre'],
        ],
      },
      {
        type: 'p',
        text: 'Boolean columns such as `job_health_insurance` produce slices labelled `True` and `False`. Those labels are accurate but unfriendly. Map the index to words like `Offered` and `Not offered` before plotting.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Pie charts are bad at close comparisons',
        text: 'People judge angles less accurately than lengths. If two slices are close in size, or you have more than five categories, use a sorted bar chart instead. Use a pie only when the shares are distinct and the total is meaningful.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Always show the numbers',
        text: 'Add `autopct` so the reader does not have to estimate. If a category is small, put its percentage in the title or a note instead of squeezing it into the slice.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.14.1',
        title: 'Health Insurance Pie Chart',
        level: 1,
        prompt: 'Count `job_health_insurance` values and draw a pie chart. Label `True` as `Offered` and `False` as `Not offered`, show one-decimal percentages, and title it `Health Insurance Mentioned`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\ncounts = jobs["job_health_insurance"].value_counts()\nlabels = [...]\n# Build the pie chart, add a title, and show\n',
        hints: ['Map each index value: `["Offered" if value else "Not offered" for value in counts.index]`.', '`ax.pie(counts.values, labels=labels, autopct="%1.1f%%", startangle=90)`.', 'Use `ax.set_title(...)`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncounts = jobs["job_health_insurance"].value_counts()\nlabels = ["Offered" if value else "Not offered" for value in counts.index]\n\nfig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=labels, autopct="%1.1f%%", startangle=90, colors=["#2f6f5e", "#e6b566"])\nax.set_title("Health Insurance Mentioned")\nplt.show()',
        steps: ['`value_counts()` gives the two slice sizes and their boolean labels.', 'The list comprehension turns `True` and `False` into human words in the same order.', '`ax.pie` draws slices whose angles match each count; `autopct` prints the percentage.'],
        checks: ['\\.pie\\s*\\(', 'autopct', 'set_title\\s*\\('],
      },
      {
        id: '2.14.2',
        title: 'Job Schedule Distribution',
        level: 2,
        prompt: 'Draw a pie chart of posting counts by `job_schedule_type`, with category labels, one-decimal percentages, and the title `Job Postings by Schedule Type`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Count job_schedule_type, draw the pie, add title, show\n',
        hints: ['`counts = jobs["job_schedule_type"].value_counts()`.', 'Pass `counts.values`, `labels=counts.index`, `autopct="%1.1f%%"`, and `startangle=90`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncounts = jobs["job_schedule_type"].value_counts()\nfig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=counts.index, autopct="%1.1f%%", startangle=90, colors=["#2f6f5e", "#e6b566", "#d9643a", "#3f6fa8"])\nax.set_title("Job Postings by Schedule Type")\nplt.show()',
        steps: ['The schedule column has only a few categories, which suits a pie.', '`startangle=90` places the first slice at the top for a tidy layout.', 'Percentages make the dominant Full-time share easy to read.'],
        checks: ['\\.pie\\s*\\(', 'autopct', 'set_title\\s*\\('],
      },
      {
        id: '2.14.3',
        title: 'Degree Mentioned Pie Chart',
        level: 3,
        prompt: 'Draw a pie chart of `job_no_degree_mention`. Label `False` as `Degree mentioned` and `True` as `No degree mentioned`. Show one-decimal percentages and title it `Does the Posting Mention a Degree?`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\ncounts = jobs["job_no_degree_mention"].value_counts()\n# Think carefully: True means no degree is mentioned\n',
        hints: ['For each value in `counts.index`, return `"Degree mentioned" if not value else "No degree mentioned"`.', 'Use `ax.pie(counts.values, labels=labels, autopct="%1.1f%%", startangle=90)`.', 'Spell the title exactly as in the prompt.'],
        solution: 'import matplotlib.pyplot as plt\n\ncounts = jobs["job_no_degree_mention"].value_counts()\nlabels = ["Degree mentioned" if not value else "No degree mentioned" for value in counts.index]\n\nfig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=labels, autopct="%1.1f%%", startangle=90, colors=["#3f6fa8", "#e6b566"])\nax.set_title("Does the Posting Mention a Degree?")\nplt.show()',
        steps: ['`True` in `job_no_degree_mention` means the posting says no degree is required, so the label logic is reversed.', 'The list comprehension keeps labels aligned with slice sizes.', 'The chart shows what share of postings mention a degree at all.'],
        checks: ['\\.pie\\s*\\(', 'autopct', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'scatter-plots',
    part: 'part-3',
    title: 'matplotlib: scatter plots',
    shortTitle: 'Scatter plots',
    dek: 'Plot two numbers against each other to see relationships: demand versus pay, one point per group.',
    minutes: 11,
    source: 'Advanced · 2.15 Matplotlib Scatter Plots',
    objectives: [
      'Aggregate raw rows into one point per group before scattering.',
      'Label points so a reader knows which group is which.',
      'Use colour to compare schedule types on the same axes.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **scatter plot** puts one point at `(x, y)` for each observation. It lets you see whether two numbers move together, whether a group stands out, or whether a “best” option trades one thing for another. Usually those observations are groups you built with `groupby`.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Demand vs. pay, one point per role',
        code: `summary = (
    jobs.groupby("job_title_short")
    .agg(job_count=("job_id", "count"), median_salary=("salary_year_avg", "median"))
    .dropna()
)

fig, ax = plt.subplots(figsize=(8.5, 5.5))
ax.scatter(summary["job_count"], summary["median_salary"], s=70, color="#2f6f5e", alpha=0.85)

for title, row in summary.iterrows():
    ax.annotate(title, (row["job_count"], row["median_salary"]), xytext=(5, 4), textcoords="offset points", fontsize=8)

ax.set_title("Salary vs. Demand by Role")
ax.set_xlabel("Number of postings")
ax.set_ylabel("Median yearly salary (USD)")
plt.tight_layout()
plt.show()`,
      },
      {
        type: 'table',
        headers: ['Choice', 'Why it matters'],
        rows: [
          ['`s=70`', 'Makes points large enough to see and click in a slide'],
          ['`alpha=0.85`', 'Lets overlapping points show without turning into a solid blob'],
          ['`color` / `label`', 'Shows a third category, usually with a legend'],
          ['`ax.annotate`', 'Names important points directly instead of using a legend'],
          ['Averaged or median y-values', 'Keeps one point per group so the chart stays readable'],
        ],
      },
      {
        type: 'p',
        text: 'A scatter can suggest a relationship, but it does not prove cause. A high median salary may come from senior roles, a single country, or a small sample. Always check the counts behind each point.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Label selectively',
        text: 'Label every point when there are ten or fewer. With more points, label only the outliers or the groups that matter for your story. A chart crowded with overlapping names is harder to read than an unlabelled one.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Small groups make noisy points',
        text: 'A group with two postings can have a wild median. Add a minimum count filter, or use point size to show how many postings each point is based on.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.15.1',
        title: 'Median Yearly Salary vs. Job Count',
        level: 2,
        prompt: 'Group by `job_title_short` and compute job count and median `salary_year_avg` (drop groups without a salary). Draw a scatter with job count on x and median salary on y, label each point with the short job title, and title it `Salary vs. Demand by Role`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\nsummary = jobs.groupby("job_title_short").agg(...)\n# Scatter, annotate each role, add title and axis labels, show\n',
        hints: ['`summary = jobs.groupby("job_title_short").agg(job_count=("job_id", "count"), median_salary=("salary_year_avg", "median")).dropna()`.', 'Use `ax.scatter(summary["job_count"], summary["median_salary"])`.', 'Loop with `for title, row in summary.iterrows(): ax.annotate(title, (row["job_count"], row["median_salary"]), xytext=(5, 4), textcoords="offset points")`.'],
        solution: 'import matplotlib.pyplot as plt\n\nsummary = jobs.groupby("job_title_short").agg(job_count=("job_id", "count"), median_salary=("salary_year_avg", "median")).dropna()\n\nfig, ax = plt.subplots(figsize=(8.5, 5.5))\nax.scatter(summary["job_count"], summary["median_salary"], s=70, color="#2f6f5e", alpha=0.85)\nfor title, row in summary.iterrows():\n    ax.annotate(title, (row["job_count"], row["median_salary"]), xytext=(5, 4), textcoords="offset points", fontsize=8)\nax.set_title("Salary vs. Demand by Role")\nax.set_xlabel("Number of postings")\nax.set_ylabel("Median yearly salary (USD)")\nplt.tight_layout()\nplt.show()',
        steps: ['`agg` creates one row per role with two numbers: demand and typical pay.', '`ax.scatter` places a point at those two coordinates.', '`annotate` writes the role name just to the right of each point.'],
        checks: ['\\.scatter\\s*\\(', 'annotate\\s*\\(|ax\\.text\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.15.2',
        title: 'Top 7 Countries by Median Yearly Salary vs Job Count',
        level: 2,
        prompt: 'Group by `job_country` and compute job count and median `salary_year_avg`. Keep the seven countries with the most postings. Draw a scatter of job count vs. median salary, label each point with the country, and title it `Top 7 Countries: Salary vs. Job Count`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\ncountry = jobs.groupby("job_country").agg(...).dropna()\ntop7 = ...\n# Scatter, annotate, label axes, show\n',
        hints: ['Use the same `agg` pattern as the previous lab, grouping by `job_country`.', '`top7 = country.nlargest(7, "job_count")`.', 'Annotate with `for name, row in top7.iterrows(): ax.annotate(name, (row["job_count"], row["median_salary"]), ...)`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncountry = jobs.groupby("job_country").agg(job_count=("job_id", "count"), median_salary=("salary_year_avg", "median")).dropna()\ntop7 = country.nlargest(7, "job_count")\n\nfig, ax = plt.subplots(figsize=(8.5, 5.5))\nax.scatter(top7["job_count"], top7["median_salary"], s=80, color="#d9643a", alpha=0.85)\nfor name, row in top7.iterrows():\n    ax.annotate(name, (row["job_count"], row["median_salary"]), xytext=(5, 4), textcoords="offset points", fontsize=8)\nax.set_title("Top 7 Countries: Salary vs. Job Count")\nax.set_xlabel("Number of postings")\nax.set_ylabel("Median yearly salary (USD)")\nplt.tight_layout()\nplt.show()',
        steps: ['The aggregation produces one point per country.', '`nlargest(7, "job_count")` keeps the seven countries with the most postings.', 'Labels and axis titles make the country comparison readable without a separate legend.'],
        checks: ['\\.scatter\\s*\\(', 'annotate\\s*\\(|ax\\.text\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.15.3',
        title: 'Average Yearly Salary vs. Job Count for Top Roles by Schedule Type',
        level: 3,
        prompt: 'Keep the five most common `job_title_short` roles. For each schedule type, aggregate those roles into job count and mean `salary_year_avg`, drop missing salary groups, and add one scatter series per schedule type (with `label=`) on the same axes. Add a legend and title it `Salary vs. Demand by Schedule Type`.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\ntop_roles = jobs["job_title_short"].value_counts().head(5).index\nsubset = jobs[jobs["job_title_short"].isin(top_roles)]\n# Loop over schedule groups, scatter each with a label, add legend and title, show\n',
        hints: ['Use `colors = {"Full-time": "#2f6f5e", "Contractor": "#d9643a", "Part-time": "#3f6fa8"}` and skip schedules not in it.', 'For each group: `stats = group.groupby("job_title_short").agg(job_count=("job_id", "count"), avg_salary=("salary_year_avg", "mean")).dropna()`.', '`ax.scatter(stats["job_count"], stats["avg_salary"], label=schedule, color=colors[schedule])`.'],
        solution: 'import matplotlib.pyplot as plt\n\ntop_roles = jobs["job_title_short"].value_counts().head(5).index\nsubset = jobs[jobs["job_title_short"].isin(top_roles)]\ncolors = {"Full-time": "#2f6f5e", "Contractor": "#d9643a", "Part-time": "#3f6fa8"}\n\nfig, ax = plt.subplots(figsize=(8.5, 5.5))\nfor schedule, group in subset.groupby("job_schedule_type"):\n    if schedule not in colors:\n        continue\n    stats = group.groupby("job_title_short").agg(job_count=("job_id", "count"), avg_salary=("salary_year_avg", "mean")).dropna()\n    ax.scatter(stats["job_count"], stats["avg_salary"], s=75, color=colors[schedule], alpha=0.85, label=schedule)\n\nax.set_title("Salary vs. Demand by Schedule Type")\nax.set_xlabel("Number of postings")\nax.set_ylabel("Average yearly salary (USD)")\nax.legend(title="Schedule")\nplt.tight_layout()\nplt.show()',
        steps: ['Restricting to the top five roles keeps the chart focused.', 'Each schedule group becomes its own set of points, coloured and labelled separately.', '`ax.legend` explains the three colours; the title and axis labels frame the comparison.'],
        checks: ['\\.scatter\\s*\\(', 'legend\\s*\\(', 'set_title\\s*\\('],
      },
    ],
  },
  {
    id: 'chart-customization',
    part: 'part-3',
    title: 'matplotlib: advanced customization',
    shortTitle: 'Chart customization',
    dek: 'Small style choices — a left-aligned title, a subtitle, fewer spines — that make a chart look intentional.',
    minutes: 15,
    source: 'Advanced · 2.16 Matplotlib Advanced Customization',
    objectives: [
      'Remove unnecessary chart elements and highlight what matters.',
      'Add a subtitle and labels with `fig.text` and `bar_label`.',
      'Build a reusable visual style with colour, spacing, and annotations.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A finished chart has a visual hierarchy. The title says what to notice. The accent colour points to the key bar or peak. Everything else is quieter. You do not need many settings; you need a few used consistently.',
      },
      {
        type: 'table',
        headers: ['Element', 'Code', 'Effect'],
        rows: [
          ['Remove spines', '`ax.spines[["top", "right"]].set_visible(False)`', 'Less boxy, more modern'],
          ['Left title', '`ax.set_title("...", loc="left", fontweight="bold")`', 'Reads like a report heading'],
          ['Subtitle', '`fig.text(0.01, 0.90, "...", fontsize=9, color="#5b6b64")`', 'Adds context without crowding the title'],
          ['Highlight one mark', 'Pass a list of bar colours', 'Draws the eye to the story'],
          ['Save for sharing', '`fig.savefig("chart.png", dpi=200, bbox_inches="tight")`', 'Sharp image with no clipped labels'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A styled horizontal bar chart',
        code: `skills = (
    jobs.loc[jobs["job_title_short"] == "Data Engineer", "job_skills"]
    .str.split(";").explode().str.strip().value_counts().head(5).sort_values()
)

colors = ["#e6b566"] * len(skills)
colors[-1] = "#d9643a"

fig, ax = plt.subplots(figsize=(8, 4.5))
bars = ax.barh(skills.index, skills.values, color=colors)
ax.bar_label(bars, padding=4)

ax.set_title("Core skills for Data Engineers", loc="left", fontsize=15, fontweight="bold")
fig.text(0.01, 0.90, "Top five skills by number of postings", fontsize=9, color="#5b6b64")
ax.spines[["top", "right"]].set_visible(False)

plt.tight_layout(rect=[0, 0, 1, 0.92])
plt.show()`,
      },
      {
        type: 'p',
        text: 'The palette matters as much as the layout. Choose one dark neutral for most marks, one accent for the point of interest, and one muted tone for context. Use the same hex codes in every chart in a project, including the README.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Leave a little white space',
        text: 'A chart that touches the edge of the figure looks cramped. Use `tight_layout()` or `bbox_inches="tight"` when saving, and leave room for value labels with `bar_label(..., padding=4)`.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Style serves the message',
        text: 'If a decoration does not help the reader compare or understand, remove it. No 3D effects, no heavy grid behind every bar, no ten-colour rainbow for one series.',
      },
    ],
    context: DATASET_CONTEXT,
    contextLabel: DATASET_LABEL,
    exercises: [
      {
        id: '2.16.1',
        title: 'Job Postings Trend for Cloud Engineers',
        level: 1,
        prompt: 'Filter to `Cloud Engineer` postings and count them by month with `.resample("MS")`. Draw a line chart with markers and a thicker line, a light y-axis grid, and an annotation at the peak month. Title it `Cloud Engineer Postings Over Time` and hide the top and right spines.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\ncloud = jobs[jobs["job_title_short"] == "Cloud Engineer"].set_index("job_posted_date").resample("MS").size()\n# Plot, annotate peak, style, show\n',
        hints: ['`peak_date = cloud.idxmax()` and `peak_count = cloud.max()`.', 'Annotate with `ax.annotate(f"Peak: {peak_date:%b %Y} ({peak_count})", xy=(peak_date, peak_count), xytext=(0, 14), textcoords="offset points", ha="center")`.', 'Use `ax.grid(axis="y", alpha=0.25)` and `ax.spines[["top", "right"]].set_visible(False)`.'],
        solution: 'import matplotlib.pyplot as plt\n\ncloud = jobs[jobs["job_title_short"] == "Cloud Engineer"].set_index("job_posted_date").resample("MS").size()\npeak_date = cloud.idxmax()\npeak_count = cloud.max()\n\nfig, ax = plt.subplots(figsize=(9, 4.5))\nax.plot(cloud.index, cloud.values, marker="o", linewidth=2.4, color="#2f6f5e")\nax.annotate(f"Peak: {peak_date:%b %Y} ({peak_count})", xy=(peak_date, peak_count), xytext=(0, 14), textcoords="offset points", ha="center", fontsize=9)\nax.set_title("Cloud Engineer Postings Over Time", loc="left", fontsize=15, fontweight="bold")\nax.set_ylabel("Monthly postings")\nax.grid(axis="y", alpha=0.25)\nax.spines[["top", "right"]].set_visible(False)\nfig.autofmt_xdate()\nplt.tight_layout()\nplt.show()',
        steps: ['Setting `job_posted_date` as the index lets `resample("MS")` count postings per month.', '`idxmax` finds the month with the most postings, and `annotate` points to it.', 'A light grid and hidden spines keep attention on the line.'],
        checks: ['\\.plot\\s*\\(', 'annotate\\s*\\(', 'grid\\s*\\(', 'set_title\\s*\\('],
      },
      {
        id: '2.16.2',
        title: 'Customize Bar Chart',
        level: 2,
        prompt: 'Draw a horizontal bar chart of the top five skills for Data Engineer postings (highest on top). Highlight the top bar in an accent colour, add value labels, a left-aligned title `Core Skills for Data Engineers`, a subtitle made with `fig.text`, and hide the top and right spines.',
        starter: 'import matplotlib.pyplot as plt\n\n# jobs is already loaded\n# Compute top 5 skills, draw barh, label bars, add title/subtitle, hide spines, show\n',
        hints: ['`skills = jobs.loc[jobs["job_title_short"] == "Data Engineer", "job_skills"].str.split(";").explode().str.strip().value_counts().head(5).sort_values()`.', 'Make a colour list: `colors = ["#e6b566"] * len(skills); colors[-1] = "#d9643a"`.', 'Use `bars = ax.barh(skills.index, skills.values, color=colors)` and `ax.bar_label(bars, padding=4)`.', 'For the subtitle: `fig.text(0.01, 0.90, "The five most requested skills", fontsize=9)`.'],
        solution: 'import matplotlib.pyplot as plt\n\nskills = jobs.loc[jobs["job_title_short"] == "Data Engineer", "job_skills"].str.split(";").explode().str.strip().value_counts().head(5).sort_values()\ncolors = ["#e6b566"] * len(skills)\ncolors[-1] = "#d9643a"\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nbars = ax.barh(skills.index, skills.values, color=colors)\nax.bar_label(bars, padding=4, color="#24332f")\nax.set_title("Core Skills for Data Engineers", loc="left", fontsize=15, fontweight="bold")\nfig.text(0.01, 0.90, "The five skills that appear most often in Data Engineer postings", fontsize=9, color="#5b6b64")\nax.spines[["top", "right"]].set_visible(False)\nax.set_xlabel("Postings mentioning the skill")\nplt.tight_layout(rect=[0, 0, 1, 0.92])\nplt.show()',
        steps: ['Exploding and counting skills gives the five most requested skills.', 'Sorting ascending before `barh` puts the largest bar at the top; the colour list makes it stand out.', 'The title states the topic, the subtitle adds context, and removing spines lightens the frame.'],
        checks: ['\\.barh\\s*\\(', 'bar_label\\s*\\(|ax\\.text\\s*\\(', 'spines', 'set_title\\s*\\('],
      },
    ],
  },
];
