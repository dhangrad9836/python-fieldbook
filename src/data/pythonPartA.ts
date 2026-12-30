import type { ChapterDraft } from './types';

export const pythonPartA: ChapterDraft[] = [
  {
    id: 'variables',
    part: 'part-1',
    title: 'Variables',
    shortTitle: 'Variables',
    dek: 'Give a name to a value, then use that name to calculate, compare, and report.',
    minutes: 18,
    source: 'Basics · 1.2 Variables',
    objectives: [
      'Create variables and choose clear names.',
      'Reassign a variable and use it in a calculation.',
      'Format a numeric result for a human reader.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **variable** is a name that points to a value. In Python you create one with `=`. The name goes on the left, the value on the right. The equals sign here means **assign**, not “is equal to”.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Four variables that describe one posting',
        code: `job_title = "Data Engineer"
job_postings = 128
hourly_rate = 57.5
is_remote = True`,
      },
      {
        type: 'p',
        text: 'Once a variable exists, you can use its name anywhere you could use the value. Python replaces the name with the value when it runs the line.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `print(job_title)        # Data Engineer
print(job_postings + 12)  # 140`,
      },
      { type: 'h', text: 'Choosing good names' },
      {
        type: 'list',
        items: [
          'Use lowercase letters and underscores: `annual_salary`, not `Annual Salary`.',
          'Start with a letter or an underscore. `2nd_salary` is not valid.',
          'Describe the value, not its type. `salary` is better than `number`.',
          'Do not use Python keywords such as `for`, `class`, or `if` as names.',
        ],
      },
      { type: 'h', text: 'Change what a variable points to' },
      {
        type: 'p',
        text: 'A variable is not frozen. You can assign a new value to the same name, or calculate a new value from the old one.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `job_postings = 128
job_postings = job_postings + 12
print(job_postings)  # 140`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Read “=” as “gets”',
        text: 'In your head, read `total = base + bonus` as “total gets base plus bonus”. That small habit prevents a lot of confusion when you meet `==` later.',
      },
      { type: 'h', text: 'Showing numbers clearly' },
      {
        type: 'p',
        text: 'Plain numbers are fine for calculations. For people, format them. An f-string lets you insert a value and choose how it looks: `,` adds thousands separators and `:.2f` shows two decimals.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Formatting results',
        code: `base_salary = 120000
monthly = base_salary / 12

print(monthly)             # 10000.0
print(f"{monthly:.2f}")    # 10000.00
print(f"{base_salary:,}")  # 120,000`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Start with a value you know',
        text: 'If a result looks wrong, print the inputs first. Most bugs in beginner code are a wrong input, not a wrong formula.',
      },
    ],
    exercises: [
      {
        id: '1.2.1',
        title: 'Job Postings Count',
        level: 1,
        prompt: 'Create a variable named `job_postings` and store the number `128` in it. Print the value.',
        starter: 'job_postings = ...\n\nprint(job_postings)',
        hints: ['Put the number on the right of `=`. Do not use quotes for a number.', 'It should look like `job_postings = 128`.'],
        solution: 'job_postings = 128\n\nprint(job_postings)',
        steps: [
          'Assign `128` to the name `job_postings`.',
          'Pass `job_postings` to `print`. Python replaces the name with `128`.',
        ],
      },
      {
        id: '1.2.2',
        title: 'Store Job Information',
        level: 1,
        prompt: 'Store `"Data Engineer"` in `job_title` and `"Northwind Labs"` in `company`. Print the title, then the company, each on its own line.',
        starter: 'job_title = ...\ncompany = ...\n\nprint(job_title)\nprint(company)',
        hints: ['Text values go inside quotes.', 'Use double quotes because the strings contain no quotes of their own.'],
        solution: 'job_title = "Data Engineer"\ncompany = "Northwind Labs"\n\nprint(job_title)\nprint(company)',
        steps: [
          'Assign the title string to `job_title`.',
          'Assign the company string to `company`.',
          'Each `print` call writes one line.',
        ],
      },
      {
        id: '1.2.3',
        title: 'Calculate Total Compensation',
        level: 2,
        prompt: 'A role pays a base salary of `120000` and an annual bonus of `15000`. Store both in variables, calculate `total_compensation`, and print it.',
        starter: 'base_salary = 120000\nannual_bonus = 15000\n\ntotal_compensation = ...\nprint(total_compensation)',
        hints: ['Total compensation is base salary plus bonus.', 'Use `+` between the two variable names.'],
        solution: 'base_salary = 120000\nannual_bonus = 15000\n\ntotal_compensation = base_salary + annual_bonus\nprint(total_compensation)',
        steps: [
          'Add the two variables on the right of `=`. Python evaluates the sum first.',
          'The result, `135000`, is assigned to `total_compensation`.',
        ],
      },
      {
        id: '1.2.4',
        title: 'Calculate Monthly Salary',
        level: 2,
        prompt: 'An annual salary is `120000`. Store it in a variable, calculate the monthly salary, and print it with exactly two decimal places.',
        starter: 'annual_salary = 120000\n\nmonthly_salary = ...\nprint(f"{monthly_salary:.2f}")',
        hints: ['There are 12 months in a year.', 'Division is `/`, not `÷`.'],
        solution: 'annual_salary = 120000\n\nmonthly_salary = annual_salary / 12\nprint(f"{monthly_salary:.2f}")',
        steps: [
          'Divide `annual_salary` by `12`. In Python 3, `/` always gives a float.',
          '`10000.0` is printed as `10000.00` because of `:.2f`.',
        ],
      },
      {
        id: '1.2.5',
        title: 'Calculate Total Compensation with Bonus',
        level: 3,
        prompt: 'A role offers a base salary of `110000`, a signing bonus of `10000`, and an annual bonus equal to `8%` of the base salary. Calculate total first-year compensation and print it like `$128,800` (with a dollar sign, comma, and no decimals).',
        starter: 'base_salary = 110000\nsigning_bonus = 10000\nannual_bonus_rate = 0.08\n\ntotal_compensation = ...\nprint(f"${total_compensation:,.0f}")',
        hints: ['The annual bonus is `base_salary * annual_bonus_rate`.', 'Add all three parts: base, signing bonus, and annual bonus.', '`:,.0f` adds commas and rounds to a whole number.'],
        solution: 'base_salary = 110000\nsigning_bonus = 10000\nannual_bonus_rate = 0.08\n\nannual_bonus = base_salary * annual_bonus_rate\ntotal_compensation = base_salary + signing_bonus + annual_bonus\nprint(f"${total_compensation:,.0f}")',
        steps: [
          '`8%` as a decimal is `0.08`. Multiply the base salary by it to get `8,800`.',
          'Add base salary, signing bonus, and annual bonus: `110,000 + 10,000 + 8,800 = 128,800`.',
          'The format specifier `:,.0f` writes `128,800`; the `$` is literal text in the f-string.',
        ],
      },
    ],
  },
  {
    id: 'python-terms',
    part: 'part-1',
    title: 'Python terms',
    shortTitle: 'Python terms',
    dek: 'The vocabulary you need to read error messages, documentation, and other people’s code.',
    minutes: 14,
    source: 'Basics · Python Terms Quiz',
    objectives: [
      'Use the words statement, expression, variable, function, and argument correctly.',
      'Explain what a comment, library, and bug are.',
      'Check your understanding with a short quiz.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Programming has a small vocabulary of its own. You do not need to recite definitions, but you do need to recognize these words when a traceback or a tutorial uses them.',
      },
      {
        type: 'table',
        headers: ['Term', 'Plain meaning', 'Example'],
        rows: [
          ['Statement', 'One instruction that does something.', '`salary = 125000`'],
          ['Expression', 'Code that produces a value.', '`salary * 1.08`'],
          ['Variable', 'A name that points to a value.', '`salary`'],
          ['Assignment', 'A statement that stores a value in a name.', '`salary = 125000`'],
          ['Function', 'A named block of reusable code.', '`print(...)`, `len(...)`'],
          ['Argument', 'A value passed into a function call.', '`"Data Engineer"` in `print("Data Engineer")`'],
          ['Comment', 'Text after `#` that Python ignores.', '`# annual salary in USD`'],
          ['Library', 'A collection of reusable modules and functions.', '`pandas`, `matplotlib`'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'All eight terms in six lines',
        code: `# salary in USD (comment)
annual_salary = 125000            # assignment statement
monthly_salary = annual_salary / 12  # expression on the right

print(monthly_salary)             # function call with one argument`,
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Expression vs. statement',
        text: 'An expression *has a value*. `annual_salary / 12` is an expression. A statement *does something*. Assigning that value to a name, printing it, or importing a module are statements. Some statements contain expressions.',
      },
      { type: 'h', text: 'Bug, debug, and traceback' },
      {
        type: 'list',
        items: [
          'A **bug** is a mistake in code. A bug can stop the program or quietly produce a wrong answer.',
          '**Debugging** is the process of finding and fixing it: read the error, inspect values, change one thing at a time.',
          'A **traceback** is the report Python prints when an error stops your code. Read the last line first.',
          '**Syntax** is the grammar of the language. A `SyntaxError` means Python could not parse the line at all.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'A comment should explain why',
        text: 'The code already says *what* happens. Use comments for the reason, the source of a number, or a warning for the next reader: `# source: 2023 job postings sample`.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Quiz time',
        text: 'Answer the six questions below. If you miss one, reread the table before moving on.',
      },
    ],
    quiz: [
      {
        question: 'Which option is a valid variable name?',
        options: ['2nd_salary', 'job-title', 'annual_salary', 'for'],
        answer: 2,
        explain: 'A variable name can use letters, numbers, and underscores, but it cannot start with a number, contain a hyphen, or be a Python keyword such as `for`.',
      },
      {
        question: 'What does `=` do in `salary = 125000`?',
        options: ['Compares two values', 'Assigns a value to a name', 'Prints a value', 'Converts a value to text'],
        answer: 1,
        explain: 'A single `=` assigns the value on the right to the name on the left. Equality comparison uses `==`.',
      },
      {
        question: 'Which line is an expression?',
        options: ['salary = 125000', 'for job in jobs:', '125000 * 1.08', 'import pandas as pd'],
        answer: 2,
        explain: '`125000 * 1.08` produces a value (135000.0). The other options are statements.',
      },
      {
        question: 'In `print(job_title)`, what is `job_title`?',
        options: ['A function', 'An argument', 'A keyword', 'A comment'],
        answer: 1,
        explain: '`print` is the function. `job_title` is the argument: the value passed into the call.',
      },
      {
        question: 'What does Python do with a comment that starts with `#`?',
        options: ['Prints it', 'Ignores it when running', 'Runs it as code', 'Raises a SyntaxError'],
        answer: 1,
        explain: 'Comments are for people. Python ignores everything from `#` to the end of the line.',
      },
      {
        question: 'What is a library?',
        options: ['A type of loop', 'A reusable collection of code', 'A saved notebook', 'A kind of error message'],
        answer: 1,
        explain: 'A library is reusable code, usually a group of modules, that you import instead of writing from scratch. `pandas` is a library.',
      },
    ],
  },
  {
    id: 'data-types',
    part: 'part-1',
    title: 'Data types',
    shortTitle: 'Data types',
    dek: 'Numbers, text, true/false values, and the empty value. Learn what each one can do before you mix them.',
    minutes: 11,
    source: 'Basics · 1.3 Data Types',
    objectives: [
      'Identify integers, floats, strings, booleans, and None.',
      'Check a value’s type with `type()`.',
      'Convert between types safely with `int()`, `float()`, and `str()`.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Every value in Python has a **type**. The type decides what operations work and how the value behaves. The five you meet first are `int`, `float`, `str`, `bool`, and `NoneType`.',
      },
      {
        type: 'table',
        headers: ['Type', 'Holds', 'Examples'],
        rows: [
          ['`int`', 'Whole numbers', '`128`, `0`, `-5`'],
          ['`float`', 'Numbers with a decimal point', '`57.5`, `0.08`, `120000.0`'],
          ['`str`', 'Text inside quotes', '`"Data Engineer"`, `"128"`'],
          ['`bool`', 'Truth values', '`True`, `False`'],
          ['`NoneType`', 'The absence of a value', '`None`'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Five values, five types',
        code: `job_postings = 128
hourly_rate = 57.5
job_title = "Data Engineer"
is_remote = True
next_review = None

print(type(job_postings))  # <class 'int'>
print(type(hourly_rate))   # <class 'float'>
print(type(job_title))     # <class 'str'>
print(type(is_remote))     # <class 'bool'>
print(type(next_review))   # <class 'NoneType'>`,
      },
      { type: 'h', text: '“128” is not 128' },
      {
        type: 'p',
        text: 'A number inside quotes is a string. It looks like a number, but Python will not do arithmetic with it. This is the most common type problem when data arrives from a CSV file or an API: numbers often arrive as text.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `print("128" + "12")  # 12812  (text joined together)
print(128 + 12)      # 140    (numbers added)

count_text = "128"
count = int(count_text)
print(count + 12)    # 140`,
      },
      { type: 'h', text: 'Converting values' },
      {
        type: 'list',
        items: [
          '`int("128")` → `128`. Works when the text is a whole number.',
          '`float("57.5")` → `57.5`. Works for decimals.',
          '`int("57.5")` raises `ValueError`. Convert to `float` first, then `int` if you want to round down.',
          '`str(128)` → `"128"`. Useful when you need to join a number to text.',
          '`bool(0)` and `bool("")` are `False`; most other values are `True`.',
        ],
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Adding text and numbers fails',
        text: '`"128" + 12` raises `TypeError`. Python will not guess whether you want `"12812"` or `140`. Convert one side explicitly so your intent is clear.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'When in doubt, print the type',
        text: '`print(type(value))` is a fast way to see what you actually have. Use it when a calculation gives a strange error or a string operation fails.',
      },
    ],
    exercises: [
      {
        id: '1.3.1',
        title: 'Check Data Type',
        level: 1,
        prompt: 'Create a variable `job_postings` with the value `128`, then print its type.',
        starter: 'job_postings = 128\n\nprint(...)',
        hints: ['Pass the variable to `type()`, then print the result.', '`print(type(job_postings))` prints `<class \'int\'>`.'],
        solution: 'job_postings = 128\n\nprint(type(job_postings))',
        steps: ['`type(job_postings)` returns the class object for integers.', '`print` shows it as `<class \'int\'>`.'],
      },
      {
        id: '1.3.2',
        title: 'Check Float Type',
        level: 1,
        prompt: 'Create a variable `salary` with the value `125000.50`, then print its type.',
        starter: 'salary = 125000.50\n\nprint(...)',
        hints: ['A number with a decimal point is a float.', 'Use `print(type(salary))`.'],
        solution: 'salary = 125000.50\n\nprint(type(salary))',
        steps: ['The decimal point makes `125000.50` a `float`.', 'Print its type.'],
      },
      {
        id: '1.3.3',
        title: 'Convert to Integer',
        level: 2,
        prompt: 'The variable `job_postings_text` holds `"128"` as text. Convert it to an integer, assign it to `job_postings`, and print the value and its type on separate lines.',
        starter: 'job_postings_text = "128"\n\njob_postings = ...\nprint(job_postings)\nprint(type(job_postings))',
        hints: ['Use `int(...)` around the text variable.', '`int("128")` returns the number `128`.'],
        solution: 'job_postings_text = "128"\n\njob_postings = int(job_postings_text)\nprint(job_postings)\nprint(type(job_postings))',
        steps: [
          '`int(job_postings_text)` reads the text and returns the whole number `128`.',
          'The value prints as `128`, without quotes.',
          'Its type is now `<class \'int\'>`.',
        ],
      },
      {
        id: '1.3.4',
        title: 'Check String Type',
        level: 3,
        prompt: 'The variable `hourly_rate_text` holds `"55.50"` as text. Print its type, convert it to a float, then print the new value and its type on separate lines.',
        starter: 'hourly_rate_text = "55.50"\n\n# Print the original type, convert, then print the value and new type.\n',
        hints: ['`float("55.50")` returns `55.5`.', 'You need three `print` calls after the conversion line.'],
        solution: 'hourly_rate_text = "55.50"\n\nprint(type(hourly_rate_text))\nhourly_rate = float(hourly_rate_text)\nprint(hourly_rate)\nprint(type(hourly_rate))',
        steps: [
          'Start with text, so the first type is `<class \'str\'>`.',
          '`float(...)` parses the text into the number `55.5`. Python drops the trailing zero when printing a float.',
          'The final type is `<class \'float\'>`.',
        ],
      },
    ],
  },
  {
    id: 'strings',
    part: 'part-1',
    title: 'Strings',
    shortTitle: 'Strings',
    dek: 'Text is data too. Clean it, reshape it, search it, and measure it.',
    minutes: 13,
    source: 'Basics · 1.4 Strings; ChatBot Help',
    objectives: [
      'Create strings and combine them.',
      'Use common string methods to clean and transform text.',
      'Measure and search strings with `len()` and `in`.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **string** is a sequence of characters inside quotes. Single and double quotes work the same way. Pick one style and stay consistent.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Strings are immutable: methods return a new string',
        code: `job_title = "Data Engineer"
print(job_title.upper())       # DATA ENGINEER
print(job_title.lower())       # data engineer
print(job_title.replace("Engineer", "Analyst"))  # Data Analyst
print(len(job_title))          # 13
print("Data" in job_title)     # True

print(job_title)               # Data Engineer  (unchanged)`,
      },
      {
        type: 'p',
        text: 'Methods do not change the original string. They **return** a new one. You either store the result or use it immediately, as in `print(job_title.upper())`.',
      },
      { type: 'h', text: 'Cleaning text from real data' },
      {
        type: 'p',
        text: 'Real values arrive with extra spaces, inconsistent capitals, and messy separators. These methods do most of the daily work:',
      },
      {
        type: 'table',
        headers: ['Method', 'What it returns', 'Example result'],
        rows: [
          ['`.strip()`', 'A copy with outer whitespace removed', '`"  Remote  ".strip()` → `"Remote"`'],
          ['`.title()`', 'A copy with words capitalized', '`"data engineer".title()` → `"Data Engineer"`'],
          ['`.split(";")`', 'A list of pieces', '`"Python;SQL".split(";")` → `["Python", "SQL"]`'],
          ['`.startswith("Data")`', '`True` or `False`', 'Checks the beginning of the text'],
          ['`.count("a")`', 'How many times a piece occurs', 'Counts without changing the text'],
        ],
      },
      { type: 'h', text: 'Indexing and slicing' },
      {
        type: 'p',
        text: 'Each character has a position. Positions start at `0`. A **slice** takes a range; the stop position is not included.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `word = "Python"
print(word[0])      # P
print(word[-1])     # n  (last character)
print(word[0:3])    # Pyt
print(word[:3])     # Pyt
print(word[3:])     # hon`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Use a chatbot as a tutor, not an answer machine',
        text: 'Paste the error and ask: “What does this error mean, and what should I check first?” Then try the fix yourself. Ask for an explanation of code you already wrote; do not ask for the lab answer before you attempt it.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Strings are case-sensitive',
        text: '`"Data"` and `"data"` are different strings. `.lower()` both sides before comparing when case should not matter.',
      },
    ],
    exercises: [
      {
        id: '1.4.1',
        title: 'Convert to Uppercase',
        level: 1,
        prompt: 'Convert `job_title` to uppercase and print the result.',
        starter: 'job_title = "data engineer"\n\nprint(...)',
        hints: ['Use the `.upper()` method.', '`print(job_title.upper())` prints without changing the variable.'],
        solution: 'job_title = "data engineer"\n\nprint(job_title.upper())',
        steps: ['Call `.upper()` on the string.', 'Print the new uppercase string.'],
      },
      {
        id: '1.4.2',
        title: 'Replace Substring',
        level: 1,
        prompt: 'Replace `"Analyst"` with `"Engineer"` in `job_title` and print the new string.',
        starter: 'job_title = "Data Analyst"\n\nprint(job_title...)',
        hints: ['`.replace(old, new)` returns a new string.', 'The old and new text both go inside quotes.'],
        solution: 'job_title = "Data Analyst"\n\nprint(job_title.replace("Analyst", "Engineer"))',
        steps: ['Find the exact substring `"Analyst"`.', 'Replace it with `"Engineer"` and print the returned string.'],
      },
      {
        id: '1.4.3',
        title: 'Concatenate Strings',
        level: 2,
        prompt: 'Join `first_word` and `second_word` with a single space between them, and print the result.',
        starter: 'first_word = "Data"\nsecond_word = "Engineer"\n\nfull_title = ...\nprint(full_title)',
        hints: ['Use `+` to join strings.', 'Add a space string `" "` between the two words.'],
        solution: 'first_word = "Data"\nsecond_word = "Engineer"\n\nfull_title = first_word + " " + second_word\nprint(full_title)',
        steps: ['`+` joins strings end to end.', 'Including `" "` as its own string gives exactly one space.'],
      },
      {
        id: '1.4.4',
        title: 'Check String Length',
        level: 2,
        prompt: 'Print the number of characters in `job_title`, including the space.',
        starter: 'job_title = "Analytics Engineer"\n\nprint(...)',
        hints: ['`len()` returns the length of a string.', 'Do not count the word “Analytics” and “Engineer” separately; let Python count.'],
        solution: 'job_title = "Analytics Engineer"\n\nprint(len(job_title))',
        steps: ['`len(job_title)` counts every character, including the space.', 'The result is `18`.'],
      },
      {
        id: '1.4.5',
        title: 'Convert to Lowercase',
        level: 3,
        prompt: 'Convert `location` to lowercase. Print the lowercase version, then print a second version with spaces replaced by hyphens.',
        starter: 'location = "New York, NY"\n\nlower_location = ...\nprint(lower_location)\nslug = ...\nprint(slug)',
        hints: ['Chain `.lower()` and `.replace(" ", "-")`.', 'Store the lowercase version first so you can reuse it.'],
        solution: 'location = "New York, NY"\n\nlower_location = location.lower()\nprint(lower_location)\nslug = lower_location.replace(" ", "-")\nprint(slug)',
        steps: [
          '`.lower()` makes the text consistent: `"new york, ny"`.',
          '`.replace(" ", "-")` swaps each space for a hyphen.',
          'The comma stays because the prompt only asks to replace spaces.',
        ],
      },
    ],
  },
  {
    id: 'string-formatting',
    part: 'part-1',
    title: 'String formatting',
    shortTitle: 'String formatting',
    dek: 'Three ways to build a sentence from values — and one clear favourite.',
    minutes: 10,
    source: 'Basics · 1.5 String Formatting',
    objectives: [
      'Build readable output with f-strings.',
      'Recognize `.format()` and `%` formatting in older code.',
      'Apply number formats for money, decimals, and percentages.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'Data work ends with a message someone reads: a log line, a report, a chart title. **String formatting** puts values into text without messy concatenation and manual `str()` calls.',
      },
      { type: 'h', text: 'The modern way: f-strings' },
      {
        type: 'code',
        lang: 'python',
        caption: 'Put an `f` before the quotes and values inside braces',
        code: `job_title = "Data Engineer"
salary = 125000
share = 0.64

print(f"{job_title} earns \${salary:,} per year")
print(f"Python appears in {share:.1%} of postings")`,
      },
      {
        type: 'p',
        text: 'Inside the braces you can write any expression, then an optional colon and a **format specifier**. `,` adds thousands separators, `.2f` fixes two decimals, and `.1%` displays a fraction as a percentage.',
      },
      {
        type: 'table',
        headers: ['Specifier', 'Example', 'Result'],
        rows: [
          ['`,.0f`', '`f"{125000:,.0f}"`', '`125,000`'],
          ['`.2f`', '`f"{57.5:.2f}"`', '`57.50`'],
          ['`.1%`', '`f"{0.64:.1%}"`', '`64.0%`'],
          ['`>10`', '`f"{\'SQL\':>6}"`', '`   SQL` (right-aligned)'],
        ],
      },
      { type: 'h', text: 'The older ways' },
      {
        type: 'p',
        text: 'You will still see `.format()` and `%` formatting in older tutorials and production code. You should recognize them, even if you write f-strings in new code.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `skill = "Python"
share = 0.64

# str.format()
print("{} appears in {:.1f}% of postings".format(skill, share * 100))

# %-formatting
print("%s appears in %.1f%% of postings" % (skill, share * 100))`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Prefer f-strings',
        text: 'F-strings keep the value next to the place it appears, which makes them easier to read and change. Use them unless a project’s style guide says otherwise.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Percent formatting uses a literal %%',
        text: 'With `%` formatting, a percent sign in the output is written as `%%`. With f-strings, a literal `%` is just `%`.',
      },
    ],
    exercises: [
      {
        id: '1.5.1',
        title: 'Concatenate Strings',
        level: 1,
        prompt: 'Print `Austin, TX` by concatenating `city`, `", "`, and `state` with `+`.',
        starter: 'city = "Austin"\nstate = "TX"\n\nprint(...)',
        hints: ['Strings are joined with `+`.', 'Remember the comma and space: `city + ", " + state`.'],
        solution: 'city = "Austin"\nstate = "TX"\n\nprint(city + ", " + state)',
        steps: ['Join the city, a comma-space string, and the state.', 'Print the combined string.'],
      },
      {
        id: '1.5.2',
        title: 'Format with f-strings',
        level: 1,
        prompt: 'Use an f-string to print `Data Engineer earns $125,000 per year`.',
        starter: 'job_title = "Data Engineer"\nsalary = 125000\n\nprint(...)',
        hints: ['Start the string with `f"`.', 'Use `{salary:,}` to add the comma.', 'The dollar sign is literal text.'],
        solution: 'job_title = "Data Engineer"\nsalary = 125000\n\nprint(f"{job_title} earns ${salary:,} per year")',
        steps: ['Place `job_title` and `salary` in braces inside the f-string.', 'Apply `,` to `salary` so it prints as `125,000`.'],
      },
      {
        id: '1.5.3',
        title: 'Format with str.format()',
        level: 1,
        prompt: 'Use `.format()` to print `Data Engineer: 128 open roles`.',
        starter: 'job_title = "Data Engineer"\njob_postings = 128\n\nprint(...)',
        hints: ['Put `{}` where each value should go.', 'Call `.format(job_title, job_postings)` at the end of the string.'],
        solution: 'job_title = "Data Engineer"\njob_postings = 128\n\nprint("{}: {} open roles".format(job_title, job_postings))',
        steps: ['The first `{}` receives `job_title`.', 'The second receives `job_postings`.', '`.format(...)` replaces each placeholder in order.'],
      },
      {
        id: '1.5.4',
        title: 'Format with %-formatting',
        level: 2,
        prompt: 'Use `%` formatting to print `Python is required in 64.0% of postings`.',
        starter: 'skill = "Python"\nshare = 0.64\n\nprint(...)',
        hints: ['Use `%s` for the skill and `%.1f%%` for the percentage.', 'Pass the values as a tuple: `% (skill, share * 100)`.'],
        solution: 'skill = "Python"\nshare = 0.64\n\nprint("%s is required in %.1f%% of postings" % (skill, share * 100))',
        steps: [
          '`%s` inserts the string `Python`.',
          '`share * 100` turns `0.64` into `64.0`. `%.1f` shows one decimal.',
          '`%%` prints a literal percent sign.',
        ],
      },
    ],
  },
  {
    id: 'operators-part-1',
    part: 'part-1',
    title: 'Operators, part 1',
    shortTitle: 'Operators, part 1',
    dek: 'Arithmetic and comparisons: the maths that turn raw numbers into answers.',
    minutes: 11,
    source: 'Basics · 1.6 Operators Part 1',
    objectives: [
      'Use arithmetic operators, including integer division and remainder.',
      'Compare values with `==`, `!=`, `>`, `<`, `>=`, and `<=`.',
      'Apply operator precedence and parentheses correctly.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'An **operator** takes values and produces a result. Arithmetic operators work on numbers. Comparison operators ask a yes/no question and return `True` or `False`.',
      },
      {
        type: 'table',
        headers: ['Operator', 'Name', 'Example', 'Result'],
        rows: [
          ['`+`', 'Addition', '`120000 + 15000`', '`135000`'],
          ['`-`', 'Subtraction', '`120000 - 10000`', '`110000`'],
          ['`*`', 'Multiplication', '`60 * 40 * 52`', '`124800`'],
          ['`/`', 'Division', '`120000 / 12`', '`10000.0`'],
          ['`//`', 'Floor division', '`47 // 5`', '`9`'],
          ['`%`', 'Remainder', '`47 % 5`', '`2`'],
          ['`**`', 'Exponent', '`2 ** 3`', '`8`'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'What the extra operators do',
        code: `job_postings = 47
per_page = 5

full_pages = job_postings // per_page
leftover = job_postings % per_page

print(f"{full_pages} full pages, {leftover} left over")  # 9 full pages, 2 left over`,
      },
      { type: 'h', text: 'Comparisons answer a question' },
      {
        type: 'code',
        lang: 'python',
        code: `offer_a = 120000
offer_b = 135000

print(offer_b > offer_a)    # True
print(offer_b == offer_a)   # False
print(offer_b != offer_a)   # True
print(offer_b >= 135000)    # True`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'One equals sign assigns; two compare',
        text: '`salary = 120000` stores a value. `salary == 120000` asks whether the value is equal. Mixing them up is one of the most common beginner bugs.',
      },
      { type: 'h', text: 'Order of operations' },
      {
        type: 'p',
        text: 'Python follows the usual order: parentheses, then `**`, then `*`, `/`, `//`, `%`, then `+` and `-`. Comparisons come last. When a formula has several steps, add parentheses to show your intent.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `print(2 + 3 * 4)      # 14, not 20
print((2 + 3) * 4)    # 20

average = (120000 + 138000 + 105000) / 3
print(average)        # 121000.0`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Divide by the count you mean',
        text: 'An average is a sum divided by the number of values. If you drop a missing value, drop it from the count too, or the average will be too low.',
      },
    ],
    exercises: [
      {
        id: '1.6.1',
        title: 'Calculate Annual Salary',
        level: 1,
        prompt: 'An hourly rate is `60`, the role is `40` hours per week, and the year has `52` weeks. Calculate the annual salary and print it.',
        starter: 'hourly_rate = 60\nhours_per_week = 40\nweeks_per_year = 52\n\nannual_salary = ...\nprint(annual_salary)',
        hints: ['Multiply the three variables together.', '`annual_salary = hourly_rate * hours_per_week * weeks_per_year`.'],
        solution: 'hourly_rate = 60\nhours_per_week = 40\nweeks_per_year = 52\n\nannual_salary = hourly_rate * hours_per_week * weeks_per_year\nprint(annual_salary)',
        steps: ['`60 * 40 = 2400` per week.', '`2400 * 52 = 124800` per year.', 'Print the result.'],
      },
      {
        id: '1.6.2',
        title: 'Compare Salaries',
        level: 1,
        prompt: 'Print `True` if `offer_b` is greater than `offer_a`, otherwise print `False`. Use a comparison operator.',
        starter: 'offer_a = 120000\noffer_b = 135000\n\nprint(...)',
        hints: ['Use `>`.', 'The comparison itself returns a boolean, so you can print it directly.'],
        solution: 'offer_a = 120000\noffer_b = 135000\n\nprint(offer_b > offer_a)',
        steps: ['`135000 > 120000` evaluates to `True`.', 'Print the boolean directly.'],
      },
      {
        id: '1.6.3',
        title: 'Calculate Remainder',
        level: 2,
        prompt: 'There are `47` job postings and each page shows `5`. Print the number of full pages, then the number of leftover postings, each on its own line.',
        starter: 'job_postings = 47\njobs_per_page = 5\n\nfull_pages = ...\nleftover = ...\nprint(full_pages)\nprint(leftover)',
        hints: ['Use `//` for full pages.', 'Use `%` for the remainder.'],
        solution: 'job_postings = 47\njobs_per_page = 5\n\nfull_pages = job_postings // jobs_per_page\nleftover = job_postings % jobs_per_page\nprint(full_pages)\nprint(leftover)',
        steps: [
          '`47 // 5` gives `9`: nine complete pages.',
          '`47 % 5` gives `2`: the postings left over.',
        ],
      },
      {
        id: '1.6.4',
        title: 'Increment Job Postings',
        level: 2,
        prompt: 'Increase `job_postings` by `12` using the `+=` operator, then print the new value.',
        starter: 'job_postings = 128\n\n# Add 12 using +=\nprint(job_postings)',
        hints: ['`+=` adds the right side to the variable and stores the result back.', 'Write `job_postings += 12`.'],
        solution: 'job_postings = 128\n\njob_postings += 12\nprint(job_postings)',
        steps: ['`job_postings += 12` is shorthand for `job_postings = job_postings + 12`.', 'The value becomes `140`.'],
      },
      {
        id: '1.6.5',
        title: 'Calculate Average Salary',
        level: 2,
        prompt: 'Three offers pay `120000`, `138000`, and `105000`. Calculate the average and print it with a comma and no decimal places, like `121,000`.',
        starter: 'salary_a = 120000\nsalary_b = 138000\nsalary_c = 105000\n\naverage_salary = ...\nprint(f"{average_salary:,.0f}")',
        hints: ['Add the three salaries and divide by `3`.', 'Use parentheses around the sum before dividing.', '`f"{...,:,.0f}"` formats with commas and no decimals.'],
        solution: 'salary_a = 120000\nsalary_b = 138000\nsalary_c = 105000\n\naverage_salary = (salary_a + salary_b + salary_c) / 3\nprint(f"{average_salary:,.0f}")',
        steps: [
          'The sum is `363000`.',
          'Divide by `3` to get `121000.0`.',
          '`:.0f` drops the decimal and `,` adds the thousands separator.',
        ],
      },
    ],
  },
  {
    id: 'conditionals',
    part: 'part-1',
    title: 'Conditional statements',
    shortTitle: 'Conditionals',
    dek: 'Let your code choose a path: if this is true, do that; otherwise, do something else.',
    minutes: 8,
    source: 'Basics · 1.7 Conditional Statements',
    objectives: [
      'Write `if`, `elif`, and `else` blocks with correct indentation.',
      'Combine conditions with `and`, `or`, and `not`.',
      'Handle several cases in the right order.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **conditional statement** runs a block of code only when a condition is true. The condition is any expression that produces `True` or `False`.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'One question, two paths',
        code: `years_experience = 3

if years_experience >= 2:
    print("Python required")
else:
    print("Python optional")`,
      },
      {
        type: 'p',
        text: 'The colon starts the block. The indented lines belong to it. **Indentation is not decoration** in Python; it is how the language knows which lines are inside the `if`. Use four spaces.',
      },
      { type: 'h', text: 'Several cases with elif' },
      {
        type: 'code',
        lang: 'python',
        code: `years_experience = 4

if years_experience >= 5:
    level = "Senior"
elif years_experience >= 2:
    level = "Mid-level"
else:
    level = "Entry-level"

print(level)  # Mid-level`,
      },
      {
        type: 'p',
        text: 'Python checks the branches from top to bottom. The first true branch runs, and the rest are skipped. That is why the order matters: test the most specific or highest threshold first.',
      },
      { type: 'h', text: 'Combining conditions' },
      {
        type: 'table',
        headers: ['Operator', 'True when', 'Example'],
        rows: [
          ['`and`', 'Both sides are true', '`years >= 5 and has_cloud`'],
          ['`or`', 'At least one side is true', '`skill == "Python" or skill == "SQL"`'],
          ['`not`', 'The condition is false', '`not is_remote`'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Use `in` for a list of options',
        text: '`skill in ["Python", "SQL"]` is easier to read than two equality checks joined with `or`.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: '`=` is not `==`',
        text: '`if salary = 120000:` is a `SyntaxError`. A condition must ask a question: `if salary == 120000:`.',
      },
    ],
    exercises: [
      {
        id: '1.7.1',
        title: 'Determine Python Experience',
        level: 1,
        prompt: 'If `years_experience` is at least `2`, print `Python required`. Otherwise print `Python optional`.',
        starter: 'years_experience = 3\n\n# Write an if / else block\n',
        hints: ['Use `>=` for “at least”.', 'Put each `print` on an indented line under its branch.'],
        solution: 'years_experience = 3\n\nif years_experience >= 2:\n    print("Python required")\nelse:\n    print("Python optional")',
        steps: ['`3 >= 2` is `True`.', 'Python runs the `if` block and skips the `else`.'],
      },
      {
        id: '1.7.2',
        title: 'Determine Job Skill Level',
        level: 2,
        prompt: 'Use `years` to label the skill level: `5` or more is `Senior`, `2` to `4` is `Mid-level`, and less than `2` is `Entry-level`. Print the label for `years = 4`.',
        starter: 'years = 4\n\n# Write an if / elif / else block\n',
        hints: ['Check `years >= 5` first.', 'Then check `years >= 2` in an `elif`.', 'The `else` catches everything below 2.'],
        solution: 'years = 4\n\nif years >= 5:\n    level = "Senior"\nelif years >= 2:\n    level = "Mid-level"\nelse:\n    level = "Entry-level"\n\nprint(level)',
        steps: [
          '`4 >= 5` is `False`, so Python tries the `elif`.',
          '`4 >= 2` is `True`, so `level` becomes `"Mid-level"`. The `else` is skipped.',
        ],
      },
      {
        id: '1.7.3',
        title: 'Determine Job Title',
        level: 3,
        prompt: 'Use these rules to choose a title for `years = 5` and `has_cloud = True`:\n- `5+` years and cloud experience → `Senior Data Engineer`\n- `5+` years without cloud experience → `Senior Data Analyst`\n- Under `5` years with cloud experience → `Cloud Analyst`\n- Otherwise → `Data Analyst`\nPrint the title.',
        starter: 'years = 5\nhas_cloud = True\n\n# Choose a title with if / elif / else\n',
        hints: ['The first branch needs both conditions joined with `and`.', 'The second branch only needs to check the years, because the first branch already handled cloud experience.', 'Use `elif has_cloud:` for the third branch.'],
        solution: 'years = 5\nhas_cloud = True\n\nif years >= 5 and has_cloud:\n    title = "Senior Data Engineer"\nelif years >= 5:\n    title = "Senior Data Analyst"\nelif has_cloud:\n    title = "Cloud Analyst"\nelse:\n    title = "Data Analyst"\n\nprint(title)',
        steps: [
          'The first condition is `True and True`, so it matches immediately.',
          'Because branches are checked in order, later branches can assume the earlier ones were false.',
          '`title` becomes `"Senior Data Engineer"`.',
        ],
      },
    ],
  },
  {
    id: 'lists',
    part: 'part-1',
    title: 'Lists',
    shortTitle: 'Lists',
    dek: 'An ordered, changeable collection — the workhorse for rows, titles, and sequences in Python.',
    minutes: 15,
    source: 'Basics · 1.8 Lists',
    objectives: [
      'Create lists and access items by position.',
      'Slice a list without changing the original.',
      'Add and insert items with `.append()` and `.insert()`.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **list** is an ordered collection of values inside square brackets. Lists can hold any type, including other lists. Unlike strings, lists are **mutable**: you can change them after you create them.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Indexing starts at zero',
        code: `job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]

print(job_titles[0])    # Data Analyst
print(job_titles[1])    # Data Engineer
print(job_titles[-1])   # Data Scientist
print(len(job_titles))  # 3`,
      },
      { type: 'h', text: 'Slicing: a copy of a range' },
      {
        type: 'p',
        text: 'A slice `[start:stop]` includes `start` and stops **before** `stop`. Leave out `start` to begin at the first item, or leave out `stop` to go to the end.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `job_titles = ["Data Analyst", "Data Engineer", "Data Scientist", "Analytics Engineer", "ML Engineer"]

print(job_titles[:3])    # first three
print(job_titles[2:])    # from index 2 to the end
print(job_titles[1:4])   # indexes 1, 2, 3
print(job_titles[-2:])   # last two`,
      },
      { type: 'h', text: 'Changing a list' },
      {
        type: 'table',
        headers: ['Operation', 'What it does', 'Example'],
        rows: [
          ['`jobs[2] = "ML Engineer"`', 'Replace the item at index 2', 'Direct assignment'],
          ['`jobs.append("BI Developer")`', 'Add to the end', 'One item'],
          ['`jobs.insert(1, "BI Developer")`', 'Insert before index 1', 'Shifts later items right'],
          ['`jobs.remove("Data Analyst")`', 'Remove the first matching value', 'Raises `ValueError` if missing'],
          ['`jobs.pop()`', 'Remove and return the last item', 'Or pass an index'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Append vs. insert',
        code: `skills = ["Python", "SQL"]
skills.append("Spark")
print(skills)          # ['Python', 'SQL', 'Spark']

skills.insert(1, "Git")
print(skills)          # ['Python', 'Git', 'SQL', 'Spark']`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'List methods change the list in place',
        text: '`append` and `insert` return `None`. Do not write `skills = skills.append("Spark")`, or `skills` will become `None`. Call the method on its own line.',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Rows in a table are lists too',
        text: 'A list of dictionaries — one dictionary per posting or row — is one of the most common shapes in Python data work. You will use it again in the capstone.',
      },
    ],
    exercises: [
      {
        id: '1.8.1',
        title: 'Access Second Job Title',
        level: 1,
        prompt: 'Print the second item in `job_titles`.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\nprint(...)',
        hints: ['Indexing starts at `0`, so the second item is at index `1`.', 'Use `job_titles[1]`.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\nprint(job_titles[1])',
        steps: ['Index `0` is `"Data Analyst"`.', 'Index `1` is `"Data Engineer"`.'],
      },
      {
        id: '1.8.2',
        title: 'Change Third Job Title',
        level: 1,
        prompt: 'Replace the third job title with `"Machine Learning Engineer"` and print the full list.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\n# Change index 2\nprint(job_titles)',
        hints: ['The third item is at index `2`.', 'Assign the new string to `job_titles[2]`.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\njob_titles[2] = "Machine Learning Engineer"\nprint(job_titles)',
        steps: ['Lists are mutable, so item assignment works.', '`job_titles[2]` now points to the new title.', 'Print the whole list.'],
      },
      {
        id: '1.8.3',
        title: 'Slice Job Titles List',
        level: 1,
        prompt: 'Print the first three job titles as a new list using a slice.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist", "Analytics Engineer", "ML Engineer"]\n\nprint(...)',
        hints: ['Use `job_titles[:3]`.', 'The stop index `3` is not included, so the slice ends at index `2`.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist", "Analytics Engineer", "ML Engineer"]\n\nprint(job_titles[:3])',
        steps: ['`[:3]` starts at the beginning and stops before index `3`.', 'The result is a new list with three items.'],
      },
      {
        id: '1.8.4',
        title: 'Append Job Title',
        level: 2,
        prompt: 'Append `"Analytics Engineer"` to the end of `job_titles`, then print the list.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\n# Append the title\nprint(job_titles)',
        hints: ['Call `.append(...)` on the list.', 'Do not assign the result of `append` back to the variable.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer", "Data Scientist"]\n\njob_titles.append("Analytics Engineer")\nprint(job_titles)',
        steps: ['`.append()` adds one item to the end of the existing list.', 'Print the list to see the new item.'],
      },
      {
        id: '1.8.5',
        title: 'Insert Job Title',
        level: 2,
        prompt: 'Insert `"Analytics Engineer"` at index `1` so it becomes the second item, then print the list.',
        starter: 'job_titles = ["Data Analyst", "Data Engineer"]\n\n# Insert at index 1\nprint(job_titles)',
        hints: ['Use `.insert(index, value)`.', 'Index `1` puts the new item after `"Data Analyst"`.'],
        solution: 'job_titles = ["Data Analyst", "Data Engineer"]\n\njob_titles.insert(1, "Analytics Engineer")\nprint(job_titles)',
        steps: ['`"Data Analyst"` stays at index `0`.', 'The new title takes index `1` and pushes `"Data Engineer"` to index `2`.'],
      },
    ],
  },
  {
    id: 'dictionaries',
    part: 'part-1',
    title: 'Dictionaries',
    shortTitle: 'Dictionaries',
    dek: 'Store labeled values by key. Dictionaries are how Python represents one record, one JSON response, or one job posting.',
    minutes: 10,
    source: 'Basics · 1.9 Dictionaries',
    objectives: [
      'Read and add values by key.',
      'Remove a key and merge two dictionaries.',
      'Build and access a nested dictionary.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **dictionary** stores pairs of `key: value`. Instead of asking for item number 3, you ask for the value named `"salary"`. Keys are usually strings; values can be anything.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'One job posting as a dictionary',
        code: `job = {
    "title": "Data Engineer",
    "postings": 128,
    "remote": True,
}

print(job["title"])          # Data Engineer
print(job.get("salary"))     # None  (no error)
print("location" in job)     # False`,
      },
      {
        type: 'p',
        text: 'Square brackets raise a `KeyError` when a key is missing. `.get(key, default)` returns a default instead. Use `.get()` when a key is optional, and `[]` when a missing key should be treated as a real problem.',
      },
      { type: 'h', text: 'Add, change, and remove' },
      {
        type: 'code',
        lang: 'python',
        code: `job = {"title": "Data Engineer", "postings": 128}

job["location"] = "Remote"       # add a new key
job["postings"] = 140            # change an existing value
removed = job.pop("postings")    # remove and return the value

print(job)          # {'title': 'Data Engineer', 'location': 'Remote'}
print(removed)      # 140`,
      },
      { type: 'h', text: 'Merging and nesting' },
      {
        type: 'code',
        lang: 'python',
        code: `job = {"title": "Data Engineer", "postings": 128}
details = {"location": "Remote", "schedule": "Full-time"}

merged = {**job, **details}
print(merged)

nested = {
    "title": "Data Engineer",
    "details": {"location": "Remote", "salary": 125000},
}
print(nested["details"]["salary"])   # 125000`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Think “record” first',
        text: 'When you see a dictionary in a data project, ask: what is this one record? A job posting, a user, an order. Then the keys make immediate sense.',
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'Keys are unique',
        text: 'Assigning to an existing key replaces its value; it does not create a duplicate. If you need several records, put the dictionaries in a list.',
      },
    ],
    exercises: [
      {
        id: '1.9.1',
        title: 'Access Job Postings',
        level: 1,
        prompt: 'Print the value stored under the `"postings"` key in `job`.',
        starter: 'job = {"title": "Data Engineer", "postings": 128}\n\nprint(...)',
        hints: ['Use square brackets with the key as a string.', '`job["postings"]` returns `128`.'],
        solution: 'job = {"title": "Data Engineer", "postings": 128}\n\nprint(job["postings"])',
        steps: ['Look up the key `"postings"`.', 'Print the returned value.'],
      },
      {
        id: '1.9.2',
        title: 'Add Job Role',
        level: 1,
        prompt: 'Add a new key `"location"` with the value `"Remote"` to `job`, then print the dictionary.',
        starter: 'job = {"title": "Data Engineer", "postings": 128}\n\n# Add location\nprint(job)',
        hints: ['Assign to a new key: `job["location"] = "Remote"`.', 'Use square brackets and quotes for the key name.'],
        solution: 'job = {"title": "Data Engineer", "postings": 128}\n\njob["location"] = "Remote"\nprint(job)',
        steps: ['Assigning to a missing key adds it.', 'The new key appears at the end of the dictionary.', 'Printing shows keys in insertion order.'],
      },
      {
        id: '1.9.3',
        title: 'Remove Job Role',
        level: 2,
        prompt: 'Remove the `"role"` key from `job` using `.pop()` and print the remaining dictionary.',
        starter: 'job = {"title": "Data Engineer", "postings": 128, "role": "Analytics"}\n\n# Remove the role key\nprint(job)',
        hints: ['`.pop("role")` removes the key and returns its value.', 'You can ignore the returned value if you do not need it.'],
        solution: 'job = {"title": "Data Engineer", "postings": 128, "role": "Analytics"}\n\njob.pop("role")\nprint(job)',
        steps: ['`.pop("role")` deletes the key-value pair.', 'The other keys are unchanged.'],
      },
      {
        id: '1.9.4',
        title: 'Merge Dictionaries',
        level: 2,
        prompt: 'Merge `job` and `details` into a new dictionary called `merged`, then print it.',
        starter: 'job = {"title": "Data Engineer", "postings": 128}\ndetails = {"location": "Remote", "schedule": "Full-time"}\n\nmerged = ...\nprint(merged)',
        hints: ['Use `{**job, **details}` to unpack both dictionaries into a new one.', 'Keys from the second dictionary win if there is a clash.'],
        solution: 'job = {"title": "Data Engineer", "postings": 128}\ndetails = {"location": "Remote", "schedule": "Full-time"}\n\nmerged = {**job, **details}\nprint(merged)',
        steps: [
          '`**job` unpacks the first dictionary into the new literal.',
          '`**details` adds its keys after it.',
          'Print the merged dictionary.',
        ],
      },
      {
        id: '1.9.5',
        title: 'Create Nested Dictionary',
        level: 3,
        prompt: 'Create a dictionary `job` with `"title": "Data Engineer"`, a nested `"details"` dictionary with `"location": "Remote"` and `"salary": 125000`, and `"skills": ["Python", "SQL"]`. Print the salary by chaining two key lookups.',
        starter: '# Build the nested dictionary\njob = {\n    "title": "Data Engineer",\n    ...\n}\n\nprint(job[...][...])',
        hints: ['The value of `"details"` is another dictionary.', 'First get `job["details"]`, then get `["salary"]` from that dictionary.', '`job["details"]["salary"]` reads left to right.'],
        solution: 'job = {\n    "title": "Data Engineer",\n    "details": {"location": "Remote", "salary": 125000},\n    "skills": ["Python", "SQL"],\n}\n\nprint(job["details"]["salary"])',
        steps: [
          '`job["details"]` evaluates to the inner dictionary.',
          'Adding `["salary"]` looks up the salary inside that inner dictionary.',
        ],
      },
    ],
  },
  {
    id: 'sets',
    part: 'part-1',
    title: 'Sets',
    shortTitle: 'Sets',
    dek: 'Unordered collections of unique items. Perfect for deduplicating and comparing groups of skills.',
    minutes: 5,
    source: 'Basics · 1.10 Sets',
    objectives: [
      'Create sets and remove duplicates from a list.',
      'Add and remove items.',
      'Compare sets with union, intersection, and difference.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **set** is an unordered collection with no duplicates. Use one when membership matters and order does not.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'Sets remove duplicates automatically',
        code: `locations = ["Austin", "London", "Austin", "Berlin", "London"]
unique_locations = set(locations)

print(unique_locations)        # {'Austin', 'London', 'Berlin'} (order may vary)
print(sorted(unique_locations))  # ['Austin', 'Berlin', 'London']
print("Berlin" in unique_locations)  # True`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'An empty set is `set()`, not `{}`',
        text: '`{}` creates an empty dictionary. Use `set()` when you need an empty set. Also, sets have no index, so `unique_locations[0]` raises an error.',
      },
      { type: 'h', text: 'Changing a set' },
      {
        type: 'code',
        lang: 'python',
        code: `skills = {"Python", "SQL"}
skills.add("Spark")          # add one item
skills.discard("SQL")        # remove if present; no error if missing
print(skills)                # {'Python', 'Spark'}`,
      },
      { type: 'h', text: 'Comparing sets' },
      {
        type: 'table',
        headers: ['Operation', 'Symbol', 'Meaning'],
        rows: [
          ['Union', '`a | b`', 'Everything in either set'],
          ['Intersection', '`a & b`', 'Only items in both sets'],
          ['Difference', '`a - b`', 'Items in `a` but not `b`'],
          ['Symmetric difference', '`a ^ b`', 'Items in exactly one set'],
        ],
      },
      {
        type: 'code',
        lang: 'python',
        code: `de_skills = {"Python", "SQL", "Spark"}
cloud_skills = {"AWS", "Docker", "Python"}

print(de_skills | cloud_skills)  # all five skills
print(de_skills & cloud_skills)  # {'Python'}
print(de_skills - cloud_skills)  # {'SQL', 'Spark'}`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Sort before you print',
        text: 'Set order is not guaranteed. Wrap a set in `sorted()` when you want stable, readable output in a report or a test.',
      },
    ],
    exercises: [
      {
        id: '1.10.1',
        title: 'Add Job Title to Set',
        level: 1,
        prompt: 'Add `"Data Scientist"` to `job_titles`, then print the set as a sorted list.',
        starter: 'job_titles = {"Data Analyst", "Data Engineer"}\n\n# Add Data Scientist, then print sorted(job_titles)\n',
        hints: ['Use `.add("Data Scientist")`.', '`sorted(job_titles)` returns a list in alphabetical order.'],
        solution: 'job_titles = {"Data Analyst", "Data Engineer"}\n\njob_titles.add("Data Scientist")\nprint(sorted(job_titles))',
        steps: ['`.add()` inserts the new title.', '`sorted()` turns the set into an ordered list for predictable output.'],
      },
      {
        id: '1.10.2',
        title: 'Remove Job Title from Set',
        level: 1,
        prompt: 'Remove `"Data Analyst"` from `job_titles`, then print the set as a sorted list.',
        starter: 'job_titles = {"Data Analyst", "Data Engineer", "Data Scientist"}\n\n# Remove Data Analyst, then print sorted(job_titles)\n',
        hints: ['Use `.remove(...)` or `.discard(...)`.', 'Wrap the set in `sorted()` before printing.'],
        solution: 'job_titles = {"Data Analyst", "Data Engineer", "Data Scientist"}\n\njob_titles.remove("Data Analyst")\nprint(sorted(job_titles))',
        steps: ['`.remove()` deletes the item. It raises `KeyError` if the item is missing.', 'The sorted list has two titles.'],
      },
      {
        id: '1.10.3',
        title: 'Create Unique Job Locations Set',
        level: 1,
        prompt: 'Create a set of unique locations from `locations`, then print it as a sorted list.',
        starter: 'locations = ["Austin", "London", "Austin", "Berlin", "London"]\n\nunique_locations = ...\nprint(sorted(unique_locations))',
        hints: ['Pass the list to `set()`.', 'Duplicates are removed automatically.'],
        solution: 'locations = ["Austin", "London", "Austin", "Berlin", "London"]\n\nunique_locations = set(locations)\nprint(sorted(unique_locations))',
        steps: ['`set(locations)` drops the repeated cities.', '`sorted()` gives the stable order `Austin`, `Berlin`, `London`.'],
      },
      {
        id: '1.10.4',
        title: 'Union of Job Skills Sets',
        level: 2,
        prompt: 'Combine `de_skills` and `cloud_skills` into one set of all skills using a set union, then print it as a sorted list.',
        starter: 'de_skills = {"Python", "SQL", "Spark"}\ncloud_skills = {"AWS", "Docker", "Python"}\n\nall_skills = ...\nprint(sorted(all_skills))',
        hints: ['The union operator is `|`.', '`de_skills | cloud_skills` removes the shared `"Python"` automatically.'],
        solution: 'de_skills = {"Python", "SQL", "Spark"}\ncloud_skills = {"AWS", "Docker", "Python"}\n\nall_skills = de_skills | cloud_skills\nprint(sorted(all_skills))',
        steps: ['Union keeps every distinct item from both sets.', 'Duplicates such as `"Python"` appear once.', 'Sort the result for printing.'],
      },
    ],
  },
  {
    id: 'tuples',
    part: 'part-1',
    title: 'Tuples',
    shortTitle: 'Tuples',
    dek: 'Ordered records that do not change. Use tuples for fixed groups of values and clean unpacking.',
    minutes: 7,
    source: 'Basics · 1.11 Tuples',
    objectives: [
      'Create tuples and access items by position.',
      'Make a new tuple when you need to “change” one.',
      'Unpack tuples, including nested ones.',
    ],
    blocks: [
      {
        type: 'p',
        text: 'A **tuple** is an ordered sequence like a list, but **immutable**: once created, its items cannot be replaced. Write items inside parentheses with commas.',
      },
      {
        type: 'code',
        lang: 'python',
        caption: 'A tuple is a fixed record',
        code: `job = ("Data Engineer", "Remote", 125000)

print(job[0])    # Data Engineer
print(job[-1])   # 125000
print(len(job))  # 3

job[1] = "On-site"  # TypeError: 'tuple' object does not support item assignment`,
      },
      {
        type: 'callout',
        tone: 'warn',
        title: 'A one-item tuple needs a comma',
        text: '`("Remote")` is just a string in parentheses. `("Remote",)` is a tuple with one item. The trailing comma makes it a tuple.',
      },
      { type: 'h', text: '“Changing” a tuple means making a new one' },
      {
        type: 'code',
        lang: 'python',
        code: `job = ("Data Engineer", "Remote", "Full-time")

# Drop the middle item with slicing and concatenation
job = job[:1] + job[2:]
print(job)  # ('Data Engineer', 'Full-time')

# Add an item at the end
job = job + ("Senior",)
print(job)  # ('Data Engineer', 'Full-time', 'Senior')`,
      },
      { type: 'h', text: 'Unpacking' },
      {
        type: 'p',
        text: 'Unpacking assigns each item to its own name in one line. The number of names must match the number of items.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `postings = ("Data Engineer", 128, "Remote")
title, count, location = postings

print(title)     # Data Engineer
print(count)     # 128
print(location)  # Remote

record = ("Data Engineer", (128, "Remote"), ("Python", "SQL"))
print(record[1][0])  # 128
print(record[2][1])  # SQL`,
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'When should you use a tuple?',
        text: 'Use a tuple for a fixed shape: coordinates, a date, a key-value pair, or the multiple values a function returns. Use a list when the collection will grow or change.',
      },
    ],
    exercises: [
      {
        id: '1.11.1',
        title: 'Access Job Role',
        level: 1,
        prompt: 'Print the job role (the first item) from the tuple.',
        starter: 'job = ("Data Engineer", "Remote", 125000)\n\nprint(...)',
        hints: ['Tuple indexing works like list indexing.', 'The first item is at index `0`.'],
        solution: 'job = ("Data Engineer", "Remote", 125000)\n\nprint(job[0])',
        steps: ['Access the tuple at index `0`.', 'Print the returned string.'],
      },
      {
        id: '1.11.2',
        title: 'Add Job Role to Tuple',
        level: 2,
        prompt: 'Add `"Full-time"` to the end of `job` by creating a new tuple, then print it.',
        starter: 'job = ("Data Engineer", "Remote")\n\n# Create a new tuple with Full-time added\nprint(job)',
        hints: ['You cannot append to a tuple; use `+` with another tuple.', 'Remember the comma: `("Full-time",)`.'],
        solution: 'job = ("Data Engineer", "Remote")\n\njob = job + ("Full-time",)\nprint(job)',
        steps: ['`job + ("Full-time",)` creates a new tuple.', 'Assign it back to `job` to replace the old reference.', 'The original tuple is unchanged.'],
      },
      {
        id: '1.11.3',
        title: 'Remove Job Role from Tuple',
        level: 2,
        prompt: 'Remove `"Remote"` from `job` by building a new tuple with slices, then print it.',
        starter: 'job = ("Data Engineer", "Remote", "Full-time")\n\n# Use slicing to skip "Remote"\nprint(job)',
        hints: ['`job[:1]` keeps the first item.', '`job[2:]` keeps everything from index 2 onward.', 'Join the two slices with `+`.'],
        solution: 'job = ("Data Engineer", "Remote", "Full-time")\n\njob = job[:1] + job[2:]\nprint(job)',
        steps: ['`job[:1]` is `("Data Engineer",)`.', '`job[2:]` is `("Full-time",)`.', 'Concatenating them produces the new two-item tuple.'],
      },
      {
        id: '1.11.4',
        title: 'Unpack Job Postings Tuple',
        level: 2,
        prompt: 'Unpack `postings` into `title`, `count`, and `location`. Print one line in the form `Data Engineer: 128 (Remote)`.',
        starter: 'postings = ("Data Engineer", 128, "Remote")\n\n# Unpack here, then print the formatted line\n',
        hints: ['`title, count, location = postings` assigns all three at once.', 'Use an f-string to build the line.'],
        solution: 'postings = ("Data Engineer", 128, "Remote")\n\ntitle, count, location = postings\nprint(f"{title}: {count} ({location})")',
        steps: ['Unpacking gives one name to each tuple item.', 'The f-string puts the values into the required shape.'],
      },
      {
        id: '1.11.5',
        title: 'Extract Nested Value from Tuple',
        level: 3,
        prompt: 'The tuple `record` contains a title, a nested tuple `(postings, location)`, and a nested tuple of skills. Print the posting count and the second skill, separated by ` | `, like `128 | SQL`.',
        starter: 'record = ("Data Engineer", (128, "Remote"), ("Python", "SQL"))\n\n# Use chained indexes inside an f-string\nprint(...)',
        hints: ['`record[1]` is the nested `(128, "Remote")` tuple.', 'Get the count with `record[1][0]`.', 'Get the second skill with `record[2][1]`.'],
        solution: 'record = ("Data Engineer", (128, "Remote"), ("Python", "SQL"))\n\nprint(f"{record[1][0]} | {record[2][1]}")',
        steps: [
          'Index `1` selects the postings tuple; index `0` inside it selects `128`.',
          'Index `2` selects the skills tuple; index `1` inside it selects `"SQL"`.',
          'The f-string joins both values with the separator.',
        ],
      },
    ],
  },
];
