import type { ChapterDraft } from './types';
import { WORKSPACE_CONTEXT, WORKSPACE_LABEL, URL_CONTEXT, URL_LABEL } from './contexts';

export const pythonPartB: ChapterDraft[] = [
  {
    id: 'operators-part-2',
    part: 'part-1',
    title: 'Operators, part 2',
    shortTitle: 'Operators, part 2',
    dek: 'Identity, membership, and bitwise operators: tools for asking sharper questions about values.',
    minutes: 9,
    source: 'Basics · 1.12 Operators Part 2',
    objectives: [
      'Tell the difference between `==` and `is`.',
      'Test membership with `in` and `not in`.',
      'Use bitwise operators on integers and understand a simple permission mask.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Part 1 covered arithmetic and comparisons. Part 2 covers three operator families that show up in real code: **identity**, **membership**, and **bitwise** operations.',
      },
      { type: 'h', text: 'Equality vs. identity' },
      {
        type: 'p',
        text: '`==` asks: do these values look the same? `is` asks: are these two names pointing to the exact same object in memory?',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Two separate lists with the same contents',
        code: `list_a = ["Python", "SQL"]
list_b = ["Python", "SQL"]
list_c = list_a

print(list_a == list_b)  # True  (same contents)
print(list_a is list_b)  # False (two different objects)
print(list_a is list_c)  # True  (same object)`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Use `is` mainly for `None`',
        text: 'Write `if value is None:` and `if value is not None:`. For comparing numbers and strings, use `==`. Identity checks on small integers or strings can give surprising results because Python reuses objects.',
      },
      { type: 'h', text: 'Membership' },
      {
        type: 'code',
        lang: 'python',
        code: `skills = ["Python", "SQL", "Spark"]
description = "Remote data engineering role"

print("SQL" in skills)                    # True
print("Java" not in skills)               # True
print("onsite" not in description.lower())  # True
print("Data" in "Data Engineer")           # True`,
      },
      {
        type: 'p',
        text: '`in` works on lists, tuples, sets, dictionaries (it checks keys), and strings (it checks substrings). It is one of the most readable operators in Python.',
      },
      { type: 'h', text: 'Bitwise operators' },
      {
        type: 'p',
        text: 'Bitwise operators work on the individual binary digits of integers. They are common in permissions, flags, and low-level settings.',
      },
      {
        type: 'table',
        headers: ['Operator', 'Name', 'Example', 'Result'],
        rows: [
          ['`|`', 'Bitwise OR', '`4 | 2`', '`6` (`100 | 010 = 110`)'],
          ['`&`', 'Bitwise AND', '`6 & 2`', '`2` (`110 & 010 = 010`)'],
          ['`^`', 'Bitwise XOR', '`6 ^ 2`', '`4` (`110 ^ 010 = 100`)'],
          ['`~`', 'Bitwise NOT', '`~4`', '`-5`'],
          ['`<<`', 'Left shift', '`1 << 3`', '`8`'],
          ['`>>`', 'Right shift', '`8 >> 2`', '`2`'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A tiny permission mask',
        code: `READ = 4     # 100
WRITE = 2    # 010
EXECUTE = 1  # 001

permissions = READ | WRITE
print(permissions)            # 6
print(bool(permissions & READ))   # True
print(bool(permissions & EXECUTE))  # False`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Do not confuse `&` with `and`',
        text: '`and` combines truth values and returns one of its operands. `&` compares bits and returns an integer. In conditions, `and` is almost always what you want unless you are deliberately working with bit flags.',
      },
    ],
    exercises: [
      {
        id: '1.12.1',
        title: 'Check Object Identity',
        level: 1,
        prompt: '`b` points to the same string object as `a`. Print the result of `a is b`, then print the result of `a == b`.',
        starter: 'a = "Data Engineer"\nb = a\n\nprint(a is b)\nprint(...)',
        hints: ['Identity checks whether both names point to the same object.', 'Equality uses `==`.'],
        solution: 'a = "Data Engineer"\nb = a\n\nprint(a is b)\nprint(a == b)',
        steps: ['Both names refer to one object, so `a is b` is `True`.', 'The contents are also equal, so `a == b` is `True` as well.'],
      },
      {
        id: '1.12.2',
        title: 'Check Membership in List',
        level: 1,
        prompt: 'Print whether `"SQL"` is in `skills`.',
        starter: 'skills = ["Python", "SQL", "Spark"]\n\nprint(...)',
        hints: ['Use the `in` operator.', '`"SQL" in skills` returns a boolean.'],
        solution: 'skills = ["Python", "SQL", "Spark"]\n\nprint("SQL" in skills)',
        steps: ['`in` scans the list for an equal item.', '`"SQL"` is present, so it prints `True`.'],
      },
      {
        id: '1.12.3',
        title: 'Check Substring Not in String',
        level: 2,
        prompt: 'Print `True` if `"onsite"` does not appear in `description`, ignoring case. Use `not in` and `.lower()`.',
        starter: 'description = "Remote data engineering role"\n\nprint(...)',
        hints: ['Lowercase the description before searching.', 'The expression is `"onsite" not in description.lower()`.'],
        solution: 'description = "Remote data engineering role"\n\nprint("onsite" not in description.lower())',
        steps: ['`.lower()` makes the search case-insensitive.', '`"onsite"` is absent, so `not in` returns `True`.'],
      },
      {
        id: '1.12.4',
        title: 'Check Multiple Memberships',
        level: 2,
        prompt: 'Print `True` if both `"Python"` and `"Spark"` are in `skills`, otherwise print `False`. Use a single expression with `and`.',
        starter: 'skills = ["Python", "SQL", "Spark", "AWS"]\n\nprint(...)',
        hints: ['Join two membership tests with `and`.', '`"Python" in skills and "Spark" in skills` returns one boolean.'],
        solution: 'skills = ["Python", "SQL", "Spark", "AWS"]\n\nprint("Python" in skills and "Spark" in skills)',
        steps: ['Both membership tests are `True`.', '`True and True` evaluates to `True`.'],
      },
      {
        id: '1.12.5',
        title: 'Bitwise OR Operation',
        level: 3,
        prompt: 'Permission bits are `read = 4` and `write = 2`. Use bitwise OR to combine them into `permissions` and print the result.',
        starter: 'read = 4\nwrite = 2\n\npermissions = ...\nprint(permissions)',
        hints: ['The bitwise OR operator is `|`.', '`4 | 2` combines the `100` and `010` bits into `110`, which is `6`.'],
        solution: 'read = 4\nwrite = 2\n\npermissions = read | write\nprint(permissions)',
        steps: ['In binary, `4` is `100` and `2` is `010`.', 'OR sets a bit when either side has it, giving `110`.', '`110` in decimal is `6`.'],
      },
    ],
  },
  {
    id: 'loops',
    part: 'part-1',
    title: 'Loops',
    shortTitle: 'Loops',
    dek: 'Repeat work for every row, title, or number — and stop as soon as you have the answer.',
    minutes: 15,
    source: 'Basics · 1.13 Loops',
    objectives: [
      'Iterate over lists with `for`.',
      'Accumulate a total and track an index with `enumerate`.',
      'Stop a loop early with `break`.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **loop** repeats a block of code. In data work, that usually means “do this for every posting” or “do this for every month”. The `for` loop is the one you will use most.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Every list item, one per line',
        code: `job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]

for title in job_titles:
    print(title)`,
      },
      {
        type: 'p',
        text: 'On each pass, Python takes the next item from the list, puts it in the loop variable `title`, and runs the indented block. When the list ends, the loop stops.',
      },
      { type: 'h', text: 'Building a total' },
      {
        type: 'p',
        text: 'Start a variable at zero, then add to it inside the loop. This pattern is called an **accumulator**.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `postings = [12, 18, 9, 25]
total = 0

for count in postings:
    total = total + count

print(total)  # 64`,
      },
      { type: 'h', text: 'Knowing the position' },
      {
        type: 'p',
        text: '`enumerate()` gives you both the index and the item. Pass `start=1` when you want human-friendly counting.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `for position, title in enumerate(["Data Analyst", "Data Engineer"], start=1):
    print(f"{position}. {title}")`,
      },
      { type: 'h', text: 'Breaking and continuing' },
      {
        type: 'list',
        items: [
          '`break` exits the loop immediately. Use it when you have found the first match.',
          '`continue` skips the rest of the current pass and moves to the next item.',
          '`range(5)` produces `0, 1, 2, 3, 4`. `range(1, 6)` produces `1` through `5`.',
          'A `while` loop repeats as long as a condition is true. Make sure something changes inside it, or it will never stop.',
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Find the first match, then stop looking',
        code: `job_titles = ["Data Analyst", "BI Developer", "Data Engineer", "Senior Data Engineer"]

for title in job_titles:
    if "Engineer" in title:
        print(title)
        break`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Name the loop variable after one item',
        text: 'Use `for title in job_titles`, not `for x in job_titles`. The loop reads like a sentence: “for each title in job titles”.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Watch the indentation',
        text: 'Lines inside the loop are indented once. A line after the loop is not indented and runs once. If your loop prints only one result or prints the total many times, check the indentation.',
      },
    ],
    exercises: [
      {
        id: '1.13.1',
        title: 'Print Job Titles',
        level: 1,
        prompt: 'Use a `for` loop to print each job title on its own line.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist", "Analytics Engineer"]\n\n# Loop through job_titles\n',
        hints: ['Write `for title in job_titles:`.', 'Indent the `print(title)` line with four spaces.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist", "Analytics Engineer"]\n\nfor title in job_titles:\n    print(title)',
        steps: ['Python visits each item in order.', 'The indented `print` runs once per item.'],
      },
      {
        id: '1.13.2',
        title: 'Total Job Postings',
        level: 2,
        prompt: 'Use a `for` loop to add up all the counts in `postings` and print the total.',
        starter: 'postings = [12, 18, 9, 25]\n\ntotal = 0\n# Add each count to total\n\nprint(total)',
        hints: ['Start a variable `total = 0` before the loop.', 'Inside the loop, write `total = total + count`.', 'Print `total` after the loop, at the outer indentation level.'],
        solution: 'postings = [12, 18, 9, 25]\n\ntotal = 0\nfor count in postings:\n    total = total + count\n\nprint(total)',
        steps: ['`total` starts at `0`.', 'Each pass adds one count: `12`, then `30`, then `39`, then `64`.', 'The final print runs once, after the loop.'],
      },
      {
        id: '1.13.3',
        title: 'Print Job Titles with Index',
        level: 2,
        prompt: 'Use `enumerate(..., start=1)` to print a numbered list like `1. Data Analyst`.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\n# Use enumerate with start=1\n',
        hints: ['`for position, title in enumerate(job_titles, start=1):` unpacks the index and item.', 'Print with an f-string: `f"{position}. {title}"`.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\nfor position, title in enumerate(job_titles, start=1):\n    print(f"{position}. {title}")',
        steps: ['`enumerate` produces pairs such as `(1, "Data Analyst")`.', 'The loop unpacks each pair into `position` and `title`.', 'The f-string adds the period and space.'],
      },
      {
        id: '1.13.4',
        title: 'Find First Engineer',
        level: 2,
        prompt: 'Loop through `job_titles`, print the first title that contains `"Engineer"`, then stop the loop.',
        starter: 'job_titles = ["Data Analyst", "BI Developer", "Data Engineer", "Senior Data Engineer"]\n\n# Loop, check for Engineer, then break\n',
        hints: ['Use `if "Engineer" in title:` inside the loop.', 'Print the title, then write `break` on the next line inside the `if`.'],
        solution: 'job_titles = ["Data Analyst", "BI Developer", "Data Engineer", "Senior Data Engineer"]\n\nfor title in job_titles:\n    if "Engineer" in title:\n        print(title)\n        break',
        steps: ['The first two titles do not contain `"Engineer"`, so the loop continues.', '`"Data Engineer"` matches, so it prints and hits `break`.', 'The fourth title is never visited.'],
      },
      {
        id: '1.13.5',
        title: "Print Job Titles Containing 'Data'",
        level: 3,
        prompt: 'Loop through `job_titles` and print only the titles that contain the exact substring `"Data"`.',
        starter: 'job_titles = ["Data Analyst", "Marketing Manager", "Data Engineer", "Product Designer", "Data Scientist"]\n\n# Print titles containing "Data"\n',
        hints: ['Use `if "Data" in title:` inside the loop.', 'Titles that do not match are skipped automatically when the `if` is false.'],
        solution: 'job_titles = ["Data Analyst", "Marketing Manager", "Data Engineer", "Product Designer", "Data Scientist"]\n\nfor title in job_titles:\n    if "Data" in title:\n        print(title)',
        steps: ['Each title is tested for the substring `"Data"`.', 'Three titles match and print; the others are skipped.', 'Python is case-sensitive, so the capital `D` matters.'],
      },
    ],
  },
  {
    id: 'list-comprehensions',
    part: 'part-1',
    title: 'List comprehensions',
    shortTitle: 'List comprehensions',
    dek: 'Build a new list from an old one in a single readable line.',
    minutes: 8,
    source: 'Basics · 1.14 List Comprehensions',
    objectives: [
      'Transform every item in a list with a comprehension.',
      'Filter items with an `if` clause.',
      'Decide when a loop is clearer than a comprehension.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **list comprehension** builds a new list by describing each item. The pattern is: `[expression for item in iterable if condition]`. The `if` part is optional.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'From a loop to one line',
        code: `salaries = [85000, 125000, 150000]

# With a loop
raised = []
for salary in salaries:
    raised.append(salary * 1.05)

# With a comprehension
raised = [salary * 1.05 for salary in salaries]
print(raised)  # [89250.0, 131250.0, 157500.0]`,
      },
      { type: 'h', text: 'Adding a filter' },
      {
        type: 'code',
        lang: 'python',
        code: `job_titles = ["Data Analyst", "Software Engineer", "Data Engineer", "Marketing Manager", "Data Scientist"]

data_jobs = [title for title in job_titles if title.startswith("Data")]
print(data_jobs)  # ['Data Analyst', 'Data Engineer', 'Data Scientist']`,
      },
      {
        type: 'p',
        text: 'Read a comprehension from left to right: *give me `title`, for each `title` in `job_titles`, if the title starts with `"Data"`*. Once the shape is familiar, it is faster to read than a five-line loop.',
      },
      { type: 'h', text: 'Transforming dictionaries' },
      {
        type: 'code',
        lang: 'python',
        code: `jobs = [
    {"title": "Data Analyst", "salary": 85000},
    {"title": "Data Engineer", "salary": 125000},
    {"title": "Data Scientist", "salary": 135000},
]

high_paying = [job["title"] for job in jobs if job["salary"] >= 120000]
print(high_paying)  # ['Data Engineer', 'Data Scientist']`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Clarity beats cleverness',
        text: 'If a comprehension needs two `for` clauses and three conditions, use an ordinary loop instead. The goal is a reader who understands your code on the first pass.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Exercise: Basics',
        text: 'The original course includes a short exercise video here. In this fieldbook, the three labs below are that exercise. Try each one before opening its walkthrough.',
      },
    ],
    exercises: [
      {
        id: '1.14.1',
        title: 'Convert Salaries to EUR',
        level: 1,
        prompt: 'Use a list comprehension to convert each salary from USD to EUR at a rate of `0.92`, rounded to the nearest whole number. Print the new list.',
        starter: 'salaries_usd = [100000, 120000, 150000]\nusd_to_eur = 0.92\n\nsalaries_eur = ...\nprint(salaries_eur)',
        hints: ['The expression goes before `for`: `[round(salary * usd_to_eur) for salary in salaries_usd]`.', '`round()` returns a whole number when no second argument is given.'],
        solution: 'salaries_usd = [100000, 120000, 150000]\nusd_to_eur = 0.92\n\nsalaries_eur = [round(salary * usd_to_eur) for salary in salaries_usd]\nprint(salaries_eur)',
        steps: ['For each salary, multiply by `0.92` and round.', 'The comprehension collects the three results into a new list.', '`usd_to_eur` is the number of euros one US dollar buys in this example.'],
      },
      {
        id: '1.14.2',
        title: 'Create List of Data Jobs',
        level: 2,
        prompt: 'Use a list comprehension with an `if` clause to keep only titles that start with `"Data"`. Print the result.',
        starter: 'job_titles = ["Data Analyst", "Software Engineer", "Data Engineer", "Marketing Manager", "Data Scientist"]\n\ndata_jobs = ...\nprint(data_jobs)',
        hints: ['Use `.startswith("Data")` as the condition.', 'The condition comes after the `for` clause.'],
        solution: 'job_titles = ["Data Analyst", "Software Engineer", "Data Engineer", "Marketing Manager", "Data Scientist"]\n\ndata_jobs = [title for title in job_titles if title.startswith("Data")]\nprint(data_jobs)',
        steps: ['For every title, the `if` tests whether it starts with `"Data"`.', 'Only matching titles are included in the new list.', 'The original list is unchanged.'],
      },
      {
        id: '1.14.3',
        title: 'Extract High Salary Jobs',
        level: 3,
        prompt: 'Use a list comprehension to collect the `"title"` of every job with a salary of at least `110000`. Print the resulting list.',
        starter: 'jobs = [\n    {"title": "Data Analyst", "salary": 85000},\n    {"title": "Data Engineer", "salary": 125000},\n    {"title": "Analytics Engineer", "salary": 110000},\n    {"title": "Data Scientist", "salary": 135000},\n]\n\nhigh_paying = ...\nprint(high_paying)',
        hints: ['The expression is `job["title"]`, not the whole dictionary.', 'The condition is `job["salary"] >= 110000`.'],
        solution: 'jobs = [\n    {"title": "Data Analyst", "salary": 85000},\n    {"title": "Data Engineer", "salary": 125000},\n    {"title": "Analytics Engineer", "salary": 110000},\n    {"title": "Data Scientist", "salary": 135000},\n]\n\nhigh_paying = [job["title"] for job in jobs if job["salary"] >= 110000]\nprint(high_paying)',
        steps: ['Each dictionary is tested against the threshold.', 'The Data Analyst job is excluded; the other three pass.', 'The comprehension collects only the titles.'],
      },
    ],
  },
  {
    id: 'functions',
    part: 'part-1',
    title: 'Functions',
    shortTitle: 'Functions',
    dek: 'Package a calculation once, give it a clear name, and reuse it without repeating yourself.',
    minutes: 10,
    source: 'Basics · 1.16 Functions',
    objectives: [
      'Define functions with parameters and return values.',
      'Choose between returning a value and printing it.',
      'Return several values as a tuple and use default arguments.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **function** is a named block of code that does one job. You **define** it once with `def`, then **call** it whenever you need it. Inputs go in the parentheses; the result comes back with `return`.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Define once, call many times',
        code: `def annual_salary(hourly_rate, hours_per_week=40):
    """Return yearly pay before tax, assuming 52 working weeks."""
    return hourly_rate * hours_per_week * 52

print(annual_salary(60))          # 124800
print(annual_salary(60, 32))      # 99840
print(annual_salary(hours_per_week=20, hourly_rate=75))  # 78000`,
      },
      {
        type: 'p',
        text: '`hourly_rate` and `hours_per_week` are **parameters**. The values you pass in a call are **arguments**. The default `= 40` makes the second argument optional.',
      },
      { type: 'h', text: 'Return, do not print' },
      {
        type: 'p',
        text: 'A function that `return`s a value can be tested, stored, reused, and combined. A function that only prints is a dead end: you cannot do anything with the result except look at it.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `def average_salary(salaries):
    return sum(salaries) / len(salaries)

result = average_salary([100000, 120000, 140000])
print(result)              # 120000.0
print(result * 1.1)        # 132000.0  (we can reuse the returned value)`,
      },
      { type: 'h', text: 'Returning several values' },
      {
        type: 'p',
        text: 'Python packs multiple returned values into a tuple. The caller can unpack them into separate names.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `def salary_stats(salaries):
    return min(salaries), max(salaries), sum(salaries) / len(salaries)

low, high, average = salary_stats([90000, 120000, 150000])
print(low, high, average)  # 90000 150000 120000.0`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'A function should fit in your head',
        text: 'If you cannot name what a function does in one short phrase, it probably does too many things. Split it until each name is obvious.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Scope in one sentence',
        text: 'Variables created inside a function exist only while the function runs. To use a result outside, return it. This keeps functions independent and predictable.',
      },
    ],
    exercises: [
      {
        id: '1.16.1',
        title: 'Job Title Contains',
        level: 1,
        prompt: 'Define `title_contains(job_title, keyword)` so it returns `True` when `keyword` appears in `job_title`, otherwise `False`. Then print `title_contains("Data Engineer", "Data")` and `title_contains("Data Engineer", "Manager")` on separate lines.',
        starter: 'def title_contains(job_title, keyword):\n    # Return a boolean\n    ...\n\nprint(title_contains("Data Engineer", "Data"))\nprint(title_contains("Data Engineer", "Manager"))',
        hints: ['Use `keyword in job_title` as the return expression.', 'You do not need an `if`; the membership test already returns a boolean.'],
        solution: 'def title_contains(job_title, keyword):\n    return keyword in job_title\n\nprint(title_contains("Data Engineer", "Data"))\nprint(title_contains("Data Engineer", "Manager"))',
        steps: ['`keyword in job_title` evaluates to a boolean.', '`return` sends that boolean back to the caller.', 'The first call prints `True`, the second prints `False`.'],
      },
      {
        id: '1.16.2',
        title: 'Average Salary',
        level: 1,
        prompt: 'Define `average_salary(salaries)` that returns the mean of a list of numbers. Print `average_salary([100000, 120000, 140000])`.',
        starter: 'def average_salary(salaries):\n    # Return sum divided by count\n    ...\n\nprint(average_salary([100000, 120000, 140000]))',
        hints: ['Use `sum(salaries) / len(salaries)`.', 'Return the result; do not print inside the function.'],
        solution: 'def average_salary(salaries):\n    return sum(salaries) / len(salaries)\n\nprint(average_salary([100000, 120000, 140000]))',
        steps: ['`sum` adds the three values: `360000`.', '`len` returns `3`.', 'Division gives `120000.0`, which the function returns and the outer print shows.'],
      },
      {
        id: '1.16.3',
        title: 'Salary Statistics',
        level: 2,
        prompt: 'Define `salary_stats(salaries)` that returns a tuple `(lowest, highest, average)`. Call it with `[90000, 120000, 150000]` and print the returned tuple.',
        starter: 'def salary_stats(salaries):\n    # Return three values\n    ...\n\nprint(salary_stats([90000, 120000, 150000]))',
        hints: ['Use `min(salaries)`, `max(salaries)`, and `sum(salaries) / len(salaries)`.', 'Separate the three returned expressions with commas to create a tuple.'],
        solution: 'def salary_stats(salaries):\n    return min(salaries), max(salaries), sum(salaries) / len(salaries)\n\nprint(salary_stats([90000, 120000, 150000]))',
        steps: ['`min` returns `90000`, `max` returns `150000`.', 'The mean is `360000 / 3 = 120000.0`.', 'The commas pack all three values into a tuple.'],
      },
      {
        id: '1.16.4',
        title: 'Job Posting Summary',
        level: 3,
        prompt: 'Define `summarize_postings(postings)` that takes a list of posting dictionaries and returns a string such as `3 postings | average salary: $115,000` (whole dollars with commas). Print the result for the three postings in the starter.',
        starter: 'postings = [\n    {"title": "Data Engineer", "salary": 125000},\n    {"title": "Data Analyst", "salary": 85000},\n    {"title": "Data Scientist", "salary": 135000},\n]\n\ndef summarize_postings(postings):\n    # Return "N postings | average salary: $X"\n    ...\n\nprint(summarize_postings(postings))',
        hints: ['Get the salaries with a list comprehension: `[job["salary"] for job in postings]`.', 'Calculate the average, then build the sentence with an f-string.', 'Format the average with `:,.0f`.'],
        solution: 'postings = [\n    {"title": "Data Engineer", "salary": 125000},\n    {"title": "Data Analyst", "salary": 85000},\n    {"title": "Data Scientist", "salary": 135000},\n]\n\ndef summarize_postings(postings):\n    salaries = [job["salary"] for job in postings]\n    average = sum(salaries) / len(salaries)\n    return f"{len(postings)} postings | average salary: ${average:,.0f}"\n\nprint(summarize_postings(postings))',
        steps: [
          'Extract the three salaries into a list.',
          'Their sum is `345000`; divided by `3`, the average is `115000.0`.',
          '`len(postings)` gives `3`, and `:,.0f` formats the average as `115,000`. The function returns the sentence.',
        ],
      },
    ],
  },
  {
    id: 'lambda',
    part: 'part-1',
    title: 'Lambda functions',
    shortTitle: 'Lambda',
    dek: 'Small anonymous functions for sorting, filtering, and mapping — used sparingly.',
    minutes: 11,
    source: 'Basics · 1.17 Lambda',
    objectives: [
      'Write a lambda expression and call it through a name.',
      'Use lambdas as the key for `sorted` and with `filter` and `map`.',
      'Know when a regular `def` is the better choice.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **lambda** is a small, unnamed function written in one expression: `lambda parameters: expression`. The value of the expression is returned automatically — no `return` keyword.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'The same function, two ways',
        code: `def add_bonus(salary):
    return salary * 1.08

add_bonus = lambda salary: salary * 1.08

print(add_bonus(100000))  # 108000.0`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'A lambda is still a function',
        text: 'Assigning a lambda to a name is allowed, but it is rarely the best style. The real home of `lambda` is as a short argument to another function.',
      },
      { type: 'h', text: 'Sorting with a key' },
      {
        type: 'code',
        lang: 'python',
        code: `jobs = [
    {"title": "Data Analyst", "salary": 85000},
    {"title": "Data Engineer", "salary": 125000},
    {"title": "Data Scientist", "salary": 135000},
]

by_salary = sorted(jobs, key=lambda job: job["salary"], reverse=True)
for job in by_salary:
    print(job["title"], job["salary"])`,
      },
      { type: 'h', text: 'Filter and map' },
      {
        type: 'code',
        lang: 'python',
        caption: 'filter keeps items; map transforms them',
        code: `titles = ["Data Analyst", "Data Engineer", "BI Developer", "Analytics Engineer"]

engineers = list(filter(lambda title: "Engineer" in title, titles))
print(engineers)  # ['Data Engineer', 'Analytics Engineer']

lengths = list(map(lambda title: len(title), titles))
print(lengths)    # [12, 13, 13, 18]`,
      },
      {
        type: 'p',
        text: '`filter` and `map` return lazy iterators, not lists. Wrap them in `list()` when you want to print or index the result. In modern Python, a list comprehension is often clearer than `filter` or `map` with a lambda.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Three-question test',
        text: 'Is the function one short expression? Is it used only here? Does a lambda make the line easier to read? If any answer is no, write a named `def` instead.',
      },
    ],
    exercises: [
      {
        id: '1.17.1',
        title: 'Calculate Average Salary',
        level: 1,
        prompt: 'Create a lambda named `average_salary` that returns the mean of a list. Print `average_salary([100000, 120000, 140000])`.',
        starter: 'average_salary = lambda salaries: ...\n\nprint(average_salary([100000, 120000, 140000]))',
        hints: ['The expression is `sum(salaries) / len(salaries)`.', 'No `return` keyword is used in a lambda.'],
        solution: 'average_salary = lambda salaries: sum(salaries) / len(salaries)\n\nprint(average_salary([100000, 120000, 140000]))',
        steps: ['The lambda takes one parameter, `salaries`.', 'It returns the sum divided by the count: `120000.0`.'],
      },
      {
        id: '1.17.2',
        title: 'Filter Job Titles',
        level: 2,
        prompt: 'Use `filter` with a lambda to keep only titles containing `"Engineer"`. Print the result as a list.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "BI Developer", "Analytics Engineer"]\n\nengineers = list(filter(..., job_titles))\nprint(engineers)',
        hints: ['The lambda goes before the iterable: `filter(lambda title: "Engineer" in title, job_titles)`.', 'Wrap the whole `filter(...)` call in `list(...)`.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "BI Developer", "Analytics Engineer"]\n\nengineers = list(filter(lambda title: "Engineer" in title, job_titles))\nprint(engineers)',
        steps: ['The lambda returns a boolean for each title.', '`filter` keeps only the titles where the boolean is `True`.', '`list()` materializes the result so it can be printed.'],
      },
      {
        id: '1.17.3',
        title: 'Filter Remote Python Jobs',
        level: 3,
        prompt: 'Use `filter` and `map` with lambdas to keep remote jobs whose skills include `"Python"`, then collect their titles. Print the resulting list.',
        starter: 'jobs = [\n    {"title": "Data Engineer", "remote": True, "skills": ["Python", "SQL"]},\n    {"title": "Data Analyst", "remote": False, "skills": ["SQL", "Excel"]},\n    {"title": "ML Engineer", "remote": True, "skills": ["Python", "PyTorch"]},\n    {"title": "Cloud Engineer", "remote": True, "skills": ["AWS", "Terraform"]},\n]\n\nremote_python = list(map(..., filter(..., jobs)))\nprint(remote_python)',
        hints: ['Filter condition: `lambda job: job["remote"] and "Python" in job["skills"]`.', 'Map expression: `lambda job: job["title"]`.', '`filter` runs first; `map` transforms the surviving dictionaries into titles.'],
        solution: 'jobs = [\n    {"title": "Data Engineer", "remote": True, "skills": ["Python", "SQL"]},\n    {"title": "Data Analyst", "remote": False, "skills": ["SQL", "Excel"]},\n    {"title": "ML Engineer", "remote": True, "skills": ["Python", "PyTorch"]},\n    {"title": "Cloud Engineer", "remote": True, "skills": ["AWS", "Terraform"]},\n]\n\nremote_python = list(map(lambda job: job["title"], filter(lambda job: job["remote"] and "Python" in job["skills"], jobs)))\nprint(remote_python)',
        steps: [
          '`filter` keeps Data Engineer and ML Engineer: both are remote and list Python.',
          '`map` turns each surviving dictionary into its title.',
          '`list()` materializes the result, which prints as `[\'Data Engineer\', \'ML Engineer\']`.',
        ],
      },
    ],
  },
  {
    id: 'modules',
    part: 'part-1',
    title: 'Modules',
    shortTitle: 'Modules',
    dek: 'Import code that already solves your problem — from Python’s standard library and from packages.',
    minutes: 16,
    source: 'Basics · 1.18 Modules; Exercise: Python Library',
    objectives: [
      'Import modules with `import`, `from ... import`, and `as`.',
      'Use `statistics`, `csv`, and other standard-library modules.',
      'Understand how a module differs from a library and a package.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **module** is a Python file with functions, classes, and variables. Python ships with a large **standard library** of modules, so you can read CSVs, do statistics, handle dates, and work with files without installing anything.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Three import styles',
        code: `import statistics
print(statistics.mean([55, 60, 65]))   # 60

from statistics import median
print(median([85000, 100000, 125000]))  # 100000

import math as m
print(m.ceil(4.2))  # 5`,
      },
      {
        type: 'table',
        headers: ['Term', 'Meaning', 'Example'],
        rows: [
          ['Module', 'One Python file', '`statistics`, `csv`'],
          ['Package', 'A folder of modules', '`pandas`, `matplotlib`'],
          ['Library', 'A collection of reusable code, often a package', '`pandas` is a data library'],
          ['Standard library', 'Modules bundled with Python', '`datetime`, `pathlib`, `json`'],
        ],
      },
      { type: 'h', text: 'Useful modules for data work' },
      {
        type: 'table',
        headers: ['Module', 'Use it for', 'Example call'],
        rows: [
          ['`csv`', 'Read and write CSV files row by row', '`csv.DictReader(file)`'],
          ['`statistics`', 'Mean, median, mode, standard deviation', '`statistics.mean(values)`'],
          ['`datetime`', 'Dates, times, and durations', '`datetime.date(2024, 1, 15)`'],
          ['`pathlib`', 'Paths and files as objects', '`Path("data/jobs.csv").name`'],
          ['`random`', 'Random choices and reproducible samples', '`random.Random(42).sample(...)`'],
          ['`json`', 'Read and write JSON text', '`json.loads(text)`'],
        ],
      },
      { type: 'h', text: 'Reading a CSV with the standard library' },
      {
        type: 'code',
        lang: 'python',
        caption: 'The csv module returns each row as a dictionary',
        code: `import csv

with open("data/jobs.csv", newline="", encoding="utf-8") as file:
    rows = list(csv.DictReader(file))

print(len(rows))                       # number of postings
print(rows[0]["job_title"])            # first title
print(rows[0]["salary_year_avg"])      # still a string here`,
      },
      {
        type: 'p',
        text: 'Notice that `csv` does not turn numbers into numbers for you. It gives you text. That is one reason pandas exists: `pd.read_csv` infers types such as integers, floats, booleans, and dates. In Part 2 you will switch to pandas for most table work, but the `csv` module remains useful for small, simple files.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Use `with open(...)`',
        text: 'A `with` block closes the file automatically, even if something goes wrong. It is the standard way to read a file in Python.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Exercise: Python Library',
        text: 'The course pairs this chapter with a library exercise. Labs 1.18.1 and 1.18.2 below are that practice: one uses the `statistics` module and one uses the `csv` module.',
      },
    ],
    exercises: [
      {
        id: '1.18.1',
        title: 'Calculate Annual Salary',
        level: 1,
        prompt: 'Use `statistics.mean` to find the average of the hourly rates `[55, 60, 65]`, multiply it by `2080` working hours per year, and print the annual salary.',
        starter: 'import statistics\n\nhourly_rates = [55, 60, 65]\n# Use statistics.mean, then multiply by 2080\n\nprint(...)',
        hints: ['`statistics.mean(hourly_rates)` returns `60`.', 'Multiply the average by `2080` inside `print(...)`.'],
        solution: 'import statistics\n\nhourly_rates = [55, 60, 65]\naverage_hourly = statistics.mean(hourly_rates)\nprint(average_hourly * 2080)',
        steps: ['`statistics.mean` returns `60`.', '`60 * 2080 = 124800`.', 'Print the result.'],
      },
      {
        id: '1.18.2',
        title: 'Filter Job Postings by Location',
        level: 2,
        prompt: 'Use the `csv` module to read `data/jobs.csv` (the lab already provides the file). Count the postings where `job_country` is `"Germany"` and print the count.',
        starter: 'import csv\n\n# Read data/jobs.csv with csv.DictReader, then count German postings\n',
        hints: ['Open the file with `open("data/jobs.csv", newline="", encoding="utf-8")`.', '`list(csv.DictReader(file))` gives a list of row dictionaries.', 'Count with a loop or a generator: `sum(1 for row in rows if row["job_country"] == "Germany")`.'],
        solution: 'import csv\n\nwith open("data/jobs.csv", newline="", encoding="utf-8") as file:\n    rows = list(csv.DictReader(file))\n\ngermany_postings = sum(1 for row in rows if row["job_country"] == "Germany")\nprint(germany_postings)',
        steps: ['`csv.DictReader` uses the header row as keys for each row.', 'The generator checks each row’s `job_country`.', '`sum` adds one for each match. The dataset has 8 postings from Germany.'],
      },
    ],
  },
  {
    id: 'library',
    part: 'part-1',
    title: 'Libraries',
    shortTitle: 'Libraries',
    dek: 'Install third-party tools with pip, verify them, and use the filesystem and web safely.',
    minutes: 12,
    source: 'Basics · 1.20 Library',
    objectives: [
      'Explain what pip does and how to install a library.',
      'List installed packages and verify an import.',
      'Use `pathlib` to list files and `urllib` to fetch JSON.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Python’s standard library is large, but data work relies on **third-party libraries** such as pandas, matplotlib, and seaborn. You install them from PyPI, the Python Package Index, using `pip`.',
      },
      {
        type: 'code',
        lang: 'bash',
        caption: 'Everyday pip commands',
        code: `pip install pandas
pip install pandas==2.2.3
pip install pandas matplotlib seaborn
pip list
pip freeze > requirements.txt`,
      },
      {
        type: 'p',
        text: '`pip install` downloads a package and its dependencies. `pip list` shows what is installed. `pip freeze > requirements.txt` records exact versions so another person can recreate your environment.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Install into the environment you are using',
        text: 'If a notebook says `ModuleNotFoundError: No module named \'pandas\'` after you installed pandas, the install probably went to a different Python or virtual environment. Check which interpreter or kernel your notebook uses.',
      },
      { type: 'h', text: 'Check what is installed from Python' },
      {
        type: 'code',
        lang: 'python',
        caption: 'importlib.metadata reads package information',
        code: `from importlib.metadata import distributions

names = sorted({dist.metadata["Name"] for dist in distributions() if dist.metadata["Name"]})
print(names[:10])  # your list will depend on your environment`,
      },
      { type: 'h', text: 'Files and folders with pathlib' },
      {
        type: 'code',
        lang: 'python',
        code: `from pathlib import Path

data_file = Path("data/jobs.csv")
print(data_file.name)       # jobs.csv
print(data_file.suffix)     # .csv
print(data_file.exists())   # True in the lab runtime

files = sorted(path.name for path in Path("workspace").iterdir() if path.is_file())`,
      },
      { type: 'h', text: 'Fetching data from a URL' },
      {
        type: 'code',
        lang: 'python',
        caption: 'A small JSON request with the standard library',
        code: `import json
from urllib.request import urlopen

with urlopen("https://api.example.com/jobs") as response:
    data = json.load(response)

print(data["job_postings"])`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'What the browser labs simulate',
        text: 'The browser cannot install arbitrary system packages, and external APIs may block it. Lab 1.20.4 supplies a simulated JSON response so you can practise the request-and-parse pattern offline. On your own computer, `urlopen` contacts the real server.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Read the docs for one function at a time',
        text: 'Library documentation is huge. Do not read it cover to cover. Search for the method you need, read its parameters, and try a small example in a cell.',
      },
    ],
    exercises: [
      {
        id: '1.20.1',
        title: 'List Installed Packages',
        level: 1,
        prompt: 'Use `importlib.metadata.distributions()` to collect the names of installed packages. Remove duplicates and empty names, sort them, and print the first 10.',
        starter: '# 1. Import distributions from importlib.metadata\n# 2. Collect unique, non-empty names\n# 3. Print the first 10\n',
        hints: ['`from importlib.metadata import distributions`', 'Each distribution has `dist.metadata["Name"]`.', 'A set removes duplicates; `sorted(...)` makes the order stable.'],
        solution: 'from importlib.metadata import distributions\n\nnames = sorted({dist.metadata["Name"] for dist in distributions() if dist.metadata["Name"]})\nprint(names[:10])',
        steps: [
          '`distributions()` yields a metadata object for each installed distribution.',
          'The set comprehension keeps one copy of each non-empty name, then sorts it.',
          'The first 10 names are printed. Your output depends on the environment, so this lab is checked by the code you use, not by exact output.',
        ],
        note: 'The package list depends on the runtime. In your own environment, `pip list` shows the same information.',
        checks: ['importlib\\.metadata', 'distributions\\s*\\('],
      },
      {
        id: '1.20.2',
        title: 'Install and Verify Library',
        level: 2,
        prompt: 'Import `numpy` as `np` and verify the install by printing its version. In the browser lab, numpy is already available. In your own terminal, run `pip install numpy` first.',
        starter: '# Import numpy as np, then print "numpy <version> is ready"\n',
        hints: ['Use `import numpy as np`.', 'The version string is `np.__version__`.', 'Build the line with an f-string: `f"numpy {np.__version__} is ready"`.'],
        solution: 'import numpy as np\nprint(f"numpy {np.__version__} is ready")',
        steps: ['Import the library with the conventional alias `np`.', '`np.__version__` holds the installed version.', 'Print a short confirmation. In your own environment, the version reflects what pip installed.'],
        note: 'The exact version depends on the environment, so this lab is checked by the code you use, not by exact output.',
        checks: ['import\\s+numpy\\s+as\\s+np', '__version__', 'print\\s*\\('],
      },
      {
        id: '1.20.3',
        title: 'List Files in Directory',
        level: 2,
        prompt: 'Use `pathlib.Path` to list the names of files in `workspace/`, sorted alphabetically. Print the list.',
        starter: 'from pathlib import Path\n\n# List files in workspace/, sorted by name\nfiles = ...\nprint(files)',
        hints: ['`Path("workspace").iterdir()` yields paths in the folder.', 'Filter with `if path.is_file()`.', '`sorted(path.name for path in ...)` gives a sorted list of names.'],
        solution: 'from pathlib import Path\n\nfiles = sorted(path.name for path in Path("workspace").iterdir() if path.is_file())\nprint(files)',
        steps: ['`iterdir()` visits each entry in the folder.', '`path.is_file()` ignores subfolders.', 'The generator extracts each name; `sorted` puts them in alphabetical order.'],
        context: WORKSPACE_CONTEXT,
        contextLabel: WORKSPACE_LABEL,
      },
      {
        id: '1.20.4',
        title: 'Fetch Data from URL',
        level: 3,
        prompt: 'Fetch the JSON from `https://api.example.com/jobs` using `urlopen`, parse it with `json.load`, and print the job postings count on one line and the top skill on the next, like `Job postings: 128` and `Top skill: Python`.',
        starter: 'import json\nfrom urllib.request import urlopen\n\n# Request the URL, parse the JSON, and print both lines\n',
        hints: ['Use `with urlopen("https://api.example.com/jobs") as response:`.', '`data = json.load(response)` turns the response into a dictionary.', 'Print `data["job_postings"]` and `data["top_skill"]`.'],
        solution: 'import json\nfrom urllib.request import urlopen\n\nwith urlopen("https://api.example.com/jobs") as response:\n    data = json.load(response)\n\nprint(f"Job postings: {data[\'job_postings\']}")\nprint(f"Top skill: {data[\'top_skill\']}")',
        steps: [
          '`urlopen` returns a response object that works as a context manager.',
          '`json.load` reads the response text and returns a Python dictionary.',
          'The two f-strings print the values needed for the report.',
        ],
        note: 'This browser lab replaces the network call with a simulated JSON response so it works offline. In a real project, `urlopen` contacts the server.',
        context: URL_CONTEXT,
        contextLabel: URL_LABEL,
      },
    ],
  },
  {
    id: 'classes',
    part: 'part-1',
    title: 'Classes',
    shortTitle: 'Classes',
    dek: 'Group data and behavior into your own types. Build a reusable JobPosting object.',
    minutes: 18,
    source: 'Basics · 1.21 Classes',
    objectives: [
      'Write a class with `__init__` and instance attributes.',
      'Add methods that operate on an object’s data.',
      'Return an object’s data as a dictionary and compare two objects.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **class** is a blueprint for a new type. An **object** is one thing built from that blueprint. Objects bundle **attributes** (data) with **methods** (functions that work on that data).',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A class is the blueprint; an instance is the thing',
        code: `class JobPosting:
    def __init__(self, title, salary, location="Remote"):
        self.title = title
        self.salary = salary
        self.location = location

    def annual_bonus(self, rate=0.1):
        return self.salary * rate

    def to_dict(self):
        return {
            "title": self.title,
            "salary": self.salary,
            "location": self.location,
        }

job = JobPosting("Data Engineer", 125000)
print(job.title)            # Data Engineer
print(job.annual_bonus())   # 12500.0
print(job.to_dict())        # {'title': 'Data Engineer', ...}`,
      },
      {
        type: 'p',
        text: '`__init__` is a special method that runs when you create an instance. `self` refers to the object being built. The line `self.title = title` stores the argument on the object so other methods can use it later.',
      },
      { type: 'h', text: 'Reading a class definition' },
      {
        type: 'list',
        items: [
          '`class JobPosting:` defines the blueprint. Class names use `CapWords`.',
          '`def __init__(self, ...)` sets up each new object.',
          '`self.title` is an **attribute**: one value stored on one object.',
          '`def annual_bonus(self)` is a **method**: a function available on every instance.',
          '`job = JobPosting(...)` creates an instance. Python passes the new object as `self` automatically.',
        ],
      },
      { type: 'h', text: 'Useful dunder methods' },
      {
        type: 'code',
        lang: 'python',
        code: `class JobPosting:
    def __init__(self, title, salary):
        self.title = title
        self.salary = salary

    def __repr__(self):
        return f"JobPosting(title={self.title!r}, salary={self.salary})"

    def is_higher_than(self, other):
        return self.salary > other.salary

a = JobPosting("Data Engineer", 125000)
b = JobPosting("Data Analyst", 85000)

print(a)                   # JobPosting(title='Data Engineer', salary=125000)
print(a.is_higher_than(b)) # True`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Why classes in a data book?',
        text: 'Libraries such as pandas and matplotlib are built from classes. A DataFrame is an object with methods. A Figure and an Axes are objects too. Knowing how `self` and methods work makes those libraries far less mysterious.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Start with data and one behavior',
        text: 'Do not design a large class hierarchy on day one. Start with the few fields an object needs and add a method only when the same operation keeps appearing around those fields.',
      },
    ],
    exercises: [
      {
        id: '1.21.1',
        title: 'Create JobPosting Class',
        level: 1,
        prompt: 'Create a class `JobPosting` whose `__init__` accepts `title` and `salary` and stores them as attributes. Create `job = JobPosting("Data Engineer", 125000)` and print `job.title`, then `job.salary`, on separate lines.',
        starter: 'class JobPosting:\n    def __init__(self, title, salary):\n        # Store both attributes\n        ...\n\njob = JobPosting("Data Engineer", 125000)\nprint(job.title)\nprint(job.salary)',
        hints: ['Inside `__init__`, write `self.title = title` and `self.salary = salary`.', '`self` is always the first parameter of an instance method.'],
        solution: 'class JobPosting:\n    def __init__(self, title, salary):\n        self.title = title\n        self.salary = salary\n\njob = JobPosting("Data Engineer", 125000)\nprint(job.title)\nprint(job.salary)',
        steps: [
          '`JobPosting(...)` calls `__init__` with a new object as `self`.',
          'The attributes are stored on that object.',
          'The two print calls read them back.',
        ],
      },
      {
        id: '1.21.2',
        title: 'Convert to Dictionary',
        level: 2,
        prompt: 'Create a `JobPosting` class with `title`, `salary`, and `location` attributes, plus a `to_dict()` method that returns them as a dictionary. Create `JobPosting("Data Engineer", 125000, "Remote")` and print `job.to_dict()`.',
        starter: 'class JobPosting:\n    def __init__(self, title, salary, location):\n        ...\n\n    def to_dict(self):\n        # Return a dictionary with the three fields\n        ...\n\njob = JobPosting("Data Engineer", 125000, "Remote")\nprint(job.to_dict())',
        hints: ['Store all three parameters on `self`.', 'Return `{"title": self.title, "salary": self.salary, "location": self.location}` from `to_dict`.'],
        solution: 'class JobPosting:\n    def __init__(self, title, salary, location):\n        self.title = title\n        self.salary = salary\n        self.location = location\n\n    def to_dict(self):\n        return {"title": self.title, "salary": self.salary, "location": self.location}\n\njob = JobPosting("Data Engineer", 125000, "Remote")\nprint(job.to_dict())',
        steps: [
          '`__init__` saves all three arguments as attributes.',
          '`to_dict` reads those attributes through `self` and builds a plain dictionary.',
          'The dictionary is easy to print, serialize as JSON, or turn into a row.',
        ],
      },
      {
        id: '1.21.3',
        title: 'Compare Job Salaries',
        level: 3,
        prompt: 'Create a `JobPosting` class with `title` and `salary`, and a method `is_higher_than(self, other)` that returns `True` when this job pays more than `other`. Compare `engineer = JobPosting("Data Engineer", 125000)` with `analyst = JobPosting("Data Analyst", 85000)` and print `engineer.is_higher_than(analyst)`, then `analyst.is_higher_than(engineer)`.',
        starter: 'class JobPosting:\n    def __init__(self, title, salary):\n        self.title = title\n        self.salary = salary\n\n    def is_higher_than(self, other):\n        # Compare the two salaries\n        ...\n\nengineer = JobPosting("Data Engineer", 125000)\nanalyst = JobPosting("Data Analyst", 85000)\nprint(engineer.is_higher_than(analyst))\nprint(analyst.is_higher_than(engineer))',
        hints: ['`other` is another JobPosting object, so its salary is `other.salary`.', 'Return `self.salary > other.salary`.'],
        solution: 'class JobPosting:\n    def __init__(self, title, salary):\n        self.title = title\n        self.salary = salary\n\n    def is_higher_than(self, other):\n        return self.salary > other.salary\n\nengineer = JobPosting("Data Engineer", 125000)\nanalyst = JobPosting("Data Analyst", 85000)\nprint(engineer.is_higher_than(analyst))\nprint(analyst.is_higher_than(engineer))',
        steps: [
          '`engineer.is_higher_than(analyst)` compares `125000 > 85000`: `True`.',
          '`analyst.is_higher_than(engineer)` compares `85000 > 125000`: `False`.',
          'The method uses `self` for the left side and `other` for the right side.',
        ],
      },
    ],
  },
];
