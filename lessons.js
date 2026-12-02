window.MODULES = [
  { id: "start", icon: "🌱", title: "Start here", blurb: "Python basics and, most important, how to read documentation and error messages on your own." },
  { id: "stdlib", icon: "🧱", title: "Built-in modules (no install)", blurb: "The standard library: tools that ship inside Python itself." },
  { id: "data", icon: "📊", title: "Data & tables", blurb: "Loading, cleaning, joining and transforming structured data." },
  { id: "viz", icon: "📈", title: "Charts & dashboards", blurb: "Turn numbers into pictures and shareable apps." },
  { id: "office", icon: "🗂️", title: "Excel, PDF, Word & email", blurb: "Automate the documents and reports people actually use at work." },
  { id: "web", icon: "🌐", title: "Web, APIs & browsers", blurb: "Talk to services, read web pages, validate incoming data." },
  { id: "infra", icon: "⚙️", title: "Databases & automation", blurb: "Connect to databases and run jobs on a schedule, reliably." },
  { id: "choose", icon: "🧭", title: "Choosing the right tool", blurb: "When to pick what, and the one rule that saves you from over-engineering." },
];
window.LESSONS = window.LESSONS || [];
window.L = function (o) { window.LESSONS.push(o); };
window.r = String.raw;

L({
  id: "basics", mod: "start", t: "Python basics in one sitting",
  tag: "Variables, text, lists, dictionaries, decisions, loops and functions — everything the other lessons assume.",
  why: "Every library in this app is just Python code written by other people. If you understand a handful of ideas — values, containers, decisions, repetition and functions — you can read any of them.\n\nThis lesson is the 20% of Python that appears in 90% of real code.",
  plain: "- A **variable** is a label stuck on a value: `age = 21`.\n- A **string** is text: `'hello'`. A **list** is an ordered row of things: `[1, 2, 3]`. A **dict** is a lookup table: `{'name': 'Asha', 'age': 21}`.\n- **if / elif / else** lets code choose. **for** and **while** repeat things.\n- A **function** is a named recipe: you give it inputs, it gives back an output.\n- Indentation (the spaces at the start of a line) is not decoration. It tells Python which lines belong together.",
  docs: "The official tutorial and reference describe these with precise words. Learn the words once and the docs stop being scary: an **object** is any value; a **name** is a label bound to an object; a **sequence** is an ordered container you can index; a **mapping** is a key-to-value container; an **iterable** is anything a `for` loop can walk through; a **callable** is anything you can call with `()`.",
  terms: [["object", "Any value in Python: a number, a string, a list, even a function. Everything is an object."], ["name / binding", "What the docs call a variable: `x = 5` *binds* the name `x` to the object `5`."], ["iterable", "Something you can loop over with `for`: lists, strings, dicts, files, ranges…"], ["sequence", "An ordered iterable you can index with `[0]`: list, tuple, str, range."], ["mapping", "A key → value container. The main one is `dict`."], ["callable", "Anything you can put `()` after: functions, classes, methods."], ["argument vs parameter", "*Parameter* = the name in the function definition. *Argument* = the actual value you pass in."], ["mutable / immutable", "Mutable objects can change in place (list, dict, set). Immutable ones cannot (int, str, tuple)."]],
  fns: [
    ["print(*values)", "Shows values on the screen.", "It is your eyes. Beginners and experts alike use it to check what a variable really holds.", "Quick debugging in scripts; replaced by `logging` in production code."],
    ["len(x)", "Counts items in a list, characters in a string, keys in a dict.", "Almost every loop or validation needs a size.", "Checking that an uploaded file is not empty, that a batch has 500 rows, etc."],
    ["range(start, stop, step)", "Produces numbers `start … stop-1`.", "Lets you repeat something N times without typing a list.", "Pagination loops, retry loops, building test data."],
    ["str.split / str.join / f-strings", "Cut text into pieces, glue pieces together, and build text with values inside.", "Text is the language of files, logs, URLs and APIs.", "Parsing log lines, building file names and report messages."],
    ["list.append / sorted / enumerate / zip", "Add items, sort, loop with a counter, and loop over two lists together.", "These four cover most day-to-day list work.", "Ranking customers, pairing column names with values."],
    ["dict.get(key, default) / .items()", "Safe lookup without crashing, and loop over key+value pairs.", "Data from APIs and configs is dicts all the way down.", "Reading JSON settings, counting things per category."],
  ],
  ind: ["Automation scripts at every company are mostly: read data → loop → decide → write output. You just learned all four verbs.", "Interviews and exams use the same small toolkit: lists, dicts, strings, loops, functions."],
  ex: [
    ["Values and text", r`name = "Asha"
age = 21
print("Hello,", name)
print(f"{name} will be {age + 1} next year")
print(name.upper(), len(name))
type(age)`, "The last line is just a value, so the app shows it (like a notebook does). `f\"...{x}...\"` puts values inside text."],
    ["Lists and loops", r`scores = [72, 95, 58, 88]
total = 0
for s in scores:
    total = total + s
print("total:", total)
print("average:", total / len(scores))
print("sorted:", sorted(scores, reverse=True))
print("passed:", [s for s in scores if s >= 60])`, "The last line is a **list comprehension**: a compact loop that builds a list. Read it as: 's for each s in scores, if s >= 60'."],
    ["Dictionaries", r`student = {"name": "Asha", "marks": {"math": 91, "python": 99}}
print(student["name"])
print(student["marks"]["python"])
print(student.get("city", "unknown"))   # safe: no crash if key missing
for subject, mark in student["marks"].items():
    print(subject, "->", mark)`, "Square brackets crash if the key is missing; `.get()` returns a default instead."],
    ["Functions and decisions", r`def grade(mark):
    """Return a letter for a mark."""
    if mark >= 90:
        return "A"
    elif mark >= 75:
        return "B"
    else:
        return "C"

for m in [95, 80, 40]:
    print(m, grade(m))`, "`def` creates the function. The indented block is its body. `return` hands a value back to the caller."],
  ],
  err: [["IndentationError: unexpected indent", "A line starts with spaces Python did not expect. Make lines in the same block start in the same column."], ["TypeError: can only concatenate str (not \"int\") to str", "You tried `'age: ' + 21`. Use `f'age: {21}'` or `str(21)`."], ["KeyError: 'city'", "The dict has no such key. Use `d.get('city')` or check `'city' in d` first."], ["IndexError: list index out of range", "You asked for item 10 of a 3-item list. Valid indexes are `0` to `len(list)-1`."]],
  pr: [["Make a dict that maps three of your friends to their ages, then print the name of the oldest one.", "ages = {}\n# your code here\n", "`max(ages, key=ages.get)` returns the key with the biggest value.", "ages = {'Ravi': 20, 'Mia': 23, 'Tom': 19}\nprint(max(ages, key=ages.get))"], ["Write a function `is_even(n)` that returns True when n is even. Test it on 4 and 7.", "def is_even(n):\n    pass\n", "The remainder operator `%` gives what is left over after division. Even numbers leave 0 when divided by 2.", "def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(4), is_even(7))"]],
  quiz: [["Which one is a dictionary?", ["[1, 2, 3]", "{'a': 1}", "(1, 2)", "'abc'"], 1, "Curly braces with `key: value` pairs make a dict."], ["What does `len('python')` return?", ["5", "6", "7", "An error"], 1, "p-y-t-h-o-n is six characters."], ["In the docs, an 'iterable' is…", ["Only a list", "Anything a for-loop can walk through", "A function", "A number"], 1, "Lists, strings, dicts, files and ranges are all iterables."]],
});

L({
  id: "read-docs", mod: "start", t: "How to read Python documentation",
  tag: "Decode signatures like `f(a, /, b, *, c=1, **kw) -> str` so any docs page makes sense.",
  why: "Documentation is written in a compact, precise style. It is not trying to be unfriendly; it packs a lot of meaning into symbols and a few special words. Once you can decode them, you can learn any library yourself, forever — which is your real goal.",
  plain: "Every function page starts with a **signature**: the function name followed by its parameters in brackets. Read it left to right like a form to fill in.\n\n- A name with `=` after it, like `sep=' '`, is **optional**; the value after `=` is what you get if you skip it.\n- A name with no `=` is **required**.\n- `*args` means 'any number of extra positional values'. `**kwargs` means 'any number of extra name=value pairs'.\n- `->` shows what the function **returns**.\n- A bare `*` in the list means: everything after me must be passed by name.\n- A `/` means: everything before me must be passed by position (without a name).",
  docs: "Typical sentences you will see, translated:\n\n- 'Return a new list containing…' → the function gives you a fresh list; your original is unchanged.\n- 'Modifies in place and returns `None`' → it changes your object and gives you nothing back, so do not write `x = x.sort()`.\n- 'Raises `ValueError` if…' → here is exactly when it will crash. Handle it with `try/except`.\n- 'New in version 3.9' → will not exist in older Pythons.\n- 'Deprecated since 3.12' → still works but will be removed one day; use the replacement.\n- '(optional)' / '[x]' / 'x=None' → you may leave it out.",
  terms: [["positional argument", "Given by order: `f(1, 2)`. The first value goes to the first parameter."], ["keyword argument", "Given by name: `f(b=2, a=1)`. Order no longer matters."], ["default value", "The `=value` after a parameter: used when you do not pass one."], ["*args", "Collects extra positional values into a tuple."], ["**kwargs", "Collects extra `name=value` pairs into a dict."], ["keyword-only (after `*`)", "These must be written as `name=value`."], ["positional-only (before `/`)", "These must NOT be written with a name."], ["-> T / annotation", "A hint about the type. `-> None` means nothing useful is returned."], ["Optional[X] / X | None", "Either an X or `None`."], ["iterable / sequence / mapping", "Loopable thing / ordered indexable thing / key→value thing."], ["raises", "The errors the function may throw."], ["...", "Ellipsis. In docs it often means 'and so on' or 'details omitted'."], ["method vs function", "A method lives on an object: `'abc'.upper()`. A function stands alone: `len('abc')`."], ["class / instance", "A class is a blueprint; an instance is one thing built from it."]],
  fns: [
    ["help(obj)", "Prints the documentation of any object, offline.", "The built-in docs viewer. Works with no internet.", "Experts use it daily on the terminal."],
    ["dir(obj)", "Lists the names (methods, attributes) an object has.", "Answers 'what can I do with this?' when you are lost.", "Exploring an unfamiliar library or object returned by an API."],
    ["type(obj) / isinstance(obj, T)", "Tells you what kind of thing something is.", "Half of all bugs are 'this is not the type I thought it was'.", "Debugging data pipelines."],
    ["inspect.signature(f)", "Shows the exact signature of any function as text.", "Lets you read signatures of third-party functions even without docs.", "Framework authors and debuggers."],
    ["obj.__doc__", "The raw docstring text.", "That is what `help()` shows. You can read it in code.", "Auto-generated documentation tools."],
  ],
  ind: ["Senior engineers spend more time reading than writing. The skill that separates them from beginners is exactly this: reading signatures, return types and 'raises' sections fast.", "When an error appears in production at 2 a.m., you open the docs of the function in the traceback and read the 'raises' section. That is the whole job."],
  ex: [
    ["Decode a real signature", r`import inspect

def send(to, /, subject, *attachments, urgent=False, **headers) -> bool:
    """Send a message. Returns True if sent."""
    return True

print(inspect.signature(send))
print(send("a@b.com", "Hi", urgent=True))`, "Read it: `to` is positional-only (before `/`), `subject` is normal, `*attachments` swallows extra values, `urgent` is optional and keyword-only (it comes after `*attachments`), `**headers` swallows extra `name=value` pairs, `-> bool` is the return type."],
    ["Optional vs required", r`print("a", "b", "c", sep="-", end="!\n")
# sep and end are keyword-only optional parameters of print(*values, sep=' ', end='\n', ...)

def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Asha"))
print(greet("Asha", greeting="Namaste"))
print(greet(greeting="Hi", name="Ravi"))`, "Required parameters first, optional ones (with `=`) after. You may pass by position or by name."],
    ["Let Python teach you", r`nums = [3, 1, 2]
print(dir(nums)[-11:])        # the last few names: append, sort, ...
help(nums.sort)
print(type(nums), isinstance(nums, list))
print(nums.sort())            # sorts IN PLACE and returns None
print(nums)`, "`help()` prints the docs. Notice `sort()` returns `None`: the docs say 'in place'. This is why `x = x.sort()` is a classic bug."],
    ["Return new vs modify in place", r`a = [3, 1, 2]
b = sorted(a)      # returns a NEW list
print(a, b)
a.sort()           # changes a, returns None
print(a)`, "Learn to spot 'returns a new …' vs 'in place' in docs. It prevents a huge class of bugs."],
  ],
  err: [["TypeError: f() takes 1 positional argument but 2 were given", "You passed more values than the signature allows. Count the parameters in the docs."], ["TypeError: f() got an unexpected keyword argument 'x'", "No parameter is named `x`. Check spelling in the signature, or the library version (names change)."], ["TypeError: f() missing 1 required positional argument: 'y'", "A parameter without `=` is required. Provide it."], ["AttributeError: 'list' object has no attribute 'push'", "Wrong method name. Use `dir(obj)` to see real ones (`append`, not `push`)."]],
  pr: [["Use `help()` to find what the `sep` parameter of `print` does, then print 1, 2, 3 separated by ' | '.", "# your code here\n", "`print(1, 2, 3, sep=' | ')`", "print(1, 2, 3, sep=' | ')"], ["Write a function `power(base, exponent=2)` and call it three ways: one value, two values, and with `exponent=3` by name.", "def power(base, exponent=2):\n    pass\n", "Use `base ** exponent`.", "def power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5), power(5, 3), power(5, exponent=3))"]],
  quiz: [["`f(a, *, b)` — how must you pass `b`?", ["By position", "By name: b=…", "You cannot", "As the first value"], 1, "Everything after a bare `*` is keyword-only."], ["A docs page says 'sorts in place and returns None'. What is wrong with `x = x.sort()`?", ["Nothing", "x becomes None", "It sorts backwards", "It copies the list"], 1, "`sort()` returns `None`, so you overwrite your list with `None`."], ["`**kwargs` collects…", ["Extra positional values", "Extra name=value pairs", "Only integers", "The return value"], 1, "kwargs = keyword arguments, stored in a dict."]],
});

L({
  id: "read-errors", mod: "start", t: "Errors, tracebacks and debugging",
  tag: "An error message is a map to the bug. Learn to read it from the bottom up.",
  why: "Errors are not failure; they are Python telling you exactly what it could not do and where. Beginners panic and scroll; professionals read the last line first. This lesson makes you the second kind.",
  plain: "A **traceback** lists the chain of calls that led to the crash. Read it like this:\n\n1. **Last line**: the error type and message. This is *what* went wrong.\n2. **The line just above it**: the exact code line that failed.\n3. Lines above that: how the program got there (which function called which).\n\nThen ask three questions: what did I expect this value to be? What is it really? (Use `print` or `type`.) What does the docs 'raises' section say?",
  docs: "The docs list built-in errors in the *Built-in Exceptions* page: every error has a name (`ValueError`, `KeyError`…) and a precise meaning. An **exception** is an object that is *raised* when something goes wrong; code can *catch* it with `try / except`. `finally` runs no matter what. `raise` throws your own error.",
  terms: [["traceback", "The printed list of calls leading to the error."], ["exception", "An error object. Can be caught."], ["raise", "To throw an exception."], ["catch / handle", "Use `try/except` to deal with an exception instead of crashing."], ["stack frame", "One entry in the traceback = one function call."], ["uncaught", "Nobody handled it, so the program stops."], ["EAFP", "'Easier to ask forgiveness than permission': just try, and handle the exception. The Pythonic style."]],
  fns: [
    ["try: … except ErrorType as e: …", "Run code; if that error happens, run the except block instead of crashing.", "Real programs meet missing files, bad input and network failures. They must keep going or fail politely.", "Every production script wraps risky steps (file, network, database) like this."],
    ["raise ValueError('message')", "Throw your own error with a clear message.", "Fail early and loudly when input is wrong instead of producing garbage.", "Validating function inputs and config files."],
    ["finally:", "Code that always runs, error or not.", "Closing files, connections and locks even when something fails.", "Database and file cleanup (`with` does it for you)."],
    ["traceback.print_exc()", "Prints the full traceback from inside an except block.", "Lets you log the details and still continue.", "Logging errors from background jobs."],
    ["assert condition, 'message'", "Crash if the condition is false.", "A quick self-check while developing.", "Tests and sanity checks."],
  ],
  ind: ["On-call engineers read tracebacks all day. The skill is: last line → failing line → value inspection.", "Logging the full traceback, not just 'it failed', is what makes production bugs fixable."],
  ex: [
    ["Read a traceback", r`def average(nums):
    return sum(nums) / len(nums)

print(average([4, 6]))
print(average([]))   # crashes: look at the LAST line first`, "Run it. The last line is `ZeroDivisionError: division by zero`; the line above shows `len(nums)` was 0. Fix: handle the empty list."],
    ["Handle it", r`def average(nums):
    if not nums:
        raise ValueError("average() needs at least one number")
    return sum(nums) / len(nums)

for data in ([4, 6], []):
    try:
        print(average(data))
    except ValueError as e:
        print("Could not compute:", e)
    finally:
        print("done with", data)`, "`try` runs, `except` catches only `ValueError`, `finally` always runs."],
    ["Inspect before guessing", r`row = {"price": "19.99", "qty": 3}
print(type(row["price"]), type(row["qty"]))
# total = row["price"] * row["qty"]   # would give '19.9919.9919.99'!
total = float(row["price"]) * row["qty"]
print(total)`, "No crash here, but a wrong answer. `type()` reveals the cause: the price is text, not a number. Data from files and APIs is often text."],
  ],
  err: [["ZeroDivisionError: division by zero", "A divisor was 0. Check for empty lists/zero before dividing."], ["ValueError: invalid literal for int() with base 10: 'abc'", "You asked `int('abc')`. The text is not a number. Validate or catch the error."], ["FileNotFoundError: [Errno 2] No such file or directory: 'x.csv'", "Wrong path or wrong working folder. Print `Path.cwd()` and check the name."], ["ModuleNotFoundError: No module named 'pandas'", "The library is not installed in THIS Python. Run `pip install pandas` for the same interpreter you run."], ["RecursionError: maximum recursion depth exceeded", "A function keeps calling itself with no stopping condition."]],
  pr: [["Write `to_int(text)` that returns the integer, or `None` if the text is not a number. Test on '42' and 'abc'.", "def to_int(text):\n    pass\n", "Put `int(text)` inside `try`, catch `ValueError`.", "def to_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None\n\nprint(to_int('42'), to_int('abc'))"]],
  quiz: [["Which line of a traceback tells you WHAT went wrong?", ["The first line", "The last line", "The middle", "None"], 1, "The error type and message are always last."], ["What does `finally` do?", ["Runs only on error", "Runs only on success", "Always runs", "Skips cleanup"], 2, "It is guaranteed cleanup."]],
});

L({
  id: "modules-pip", mod: "start", t: "Modules, packages, pip & virtual environments",
  tag: "Why `import` works, what 'no pip install needed' means, and how projects stay tidy.",
  why: "Python is small on purpose. Most power comes from code in other files and other people's libraries. `import` is how you bring them in. Understanding where code lives (standard library vs installed packages vs your own files) removes 80% of 'why can't it find my module?' confusion.",
  plain: "- A **module** is one `.py` file you can `import`.\n- A **package** is a folder of modules.\n- The **standard library** ships with Python. `import json` always works.\n- **Third-party** libraries (pandas, requests…) live on PyPI; you fetch them with `pip install name`.\n- A **virtual environment** is a private box of installed packages for one project, so projects do not fight over versions.\n- Your own file `helpers.py` can be imported as `import helpers`. Never name your file the same as a library (`pandas.py`!) or you will import yourself by mistake.",
  docs: "'Installed with `python -m pip install SomePackage`' means: use pip belonging to *that* Python. 'Requires Python >=3.9' states the minimum version. A **distribution** is what you install (on PyPI); a **package/module** is what you import. They may have different names: you `pip install beautifulsoup4` but `import bs4`; `pip install python-docx` but `import docx`.",
  terms: [["PyPI", "The public shop of Python packages (pypi.org)."], ["pip", "The installer: `pip install pandas`."], ["venv", "A virtual environment: `python -m venv .venv`."], ["requirements.txt", "A text list of packages a project needs."], ["import x as y", "Bring x in under the nickname y (e.g. `import pandas as pd`)."], ["from x import y", "Bring one name out of a module."], ["sys.path", "The list of folders Python searches when you import."], ["__name__ == '__main__'", "True when a file is run directly, False when imported."], ["site-packages", "The folder where pip puts third-party libraries."]],
  fns: [
    ["import module / import module as alias", "Load a module and use its names as `module.name`.", "Keeps names organised and avoids collisions.", "Universal. `import numpy as np` is a community convention."],
    ["from module import name", "Pull a specific name into your file.", "Shorter code for names used often.", "`from pathlib import Path`."],
    ["pip install name / pip freeze", "Install a library / list what is installed.", "Reproduce an environment on another machine.", "CI servers run `pip install -r requirements.txt`."],
    ["python -m venv .venv", "Create an isolated environment.", "Project A can use pandas 1.x while B uses 2.x.", "Every professional project has one."],
    ["sys.modules / module.__file__", "Where a module was loaded from.", "Debugging 'wrong version imported' problems.", "Environment troubleshooting."],
  ],
  ind: ["Every repository has a `requirements.txt` or `pyproject.toml`. New teammates run one command and are ready.", "Pinning versions (`pandas==2.2.2`) prevents 'it worked yesterday' failures after an update."],
  ex: [
    ["Standard library: just import", r`import math, json, random
from pathlib import Path

print(math.sqrt(144))
print(json.dumps({"a": 1}))
print(Path("data") / "file.csv")`, "None of these needed installing: they are part of Python."],
    ["Where did that module come from?", r`import json, sys
print(json.__file__)
print(len(sys.modules), "modules already loaded")
print(sys.version)`, "`__file__` is the file path of the module. Great for debugging."],
    ["The __main__ guard", r`def main():
    print("running as a script")

if __name__ == "__main__":
    main()`, "Code under the guard runs when you execute the file, not when another file imports it."],
  ],
  err: [["ModuleNotFoundError: No module named 'x'", "Not installed in this interpreter, or the import name differs from the pip name (`bs4` vs `beautifulsoup4`)."], ["ImportError: cannot import name 'y' from 'x'", "That name does not exist in that module/version, or you have a circular import."], ["pip: command not found", "Use `python -m pip install ...` so you use the matching Python."]],
  pr: [["Import `statistics` and print the median of [5, 1, 9, 3].", "# your code here\n", "`statistics.median(list)`", "import statistics\nprint(statistics.median([5, 1, 9, 3]))"]],
  quiz: [["You `pip install python-docx`. What do you import?", ["python_docx", "docx", "python-docx", "word"], 1, "The install name and import name can differ. Read the docs' Installation + Usage sections."], ["Why use a virtual environment?", ["It is faster", "To isolate each project's packages", "To hide code", "It is required by Python"], 1, "Isolation prevents version conflicts between projects."]],
});

L({
  id: "pathlib", mod: "stdlib", t: "pathlib, os & shutil", pip: "built in — no install",
  tag: "Work with files and folders: build paths, create folders, list, rename, copy, move, delete.",
  why: "Programs live in a world of files. Paths look different on Windows (`C:\\data\\a.csv`) and Linux/Mac (`/home/me/a.csv`). `pathlib` gives you one object-style way that works everywhere, so scripts run on any machine. `os` is the older toolbox (still everywhere in old code); `shutil` does the heavy operations: copy folders, move, zip.",
  plain: "Think of a `Path` as an address object. You can glue pieces with `/`, ask 'does it exist?', 'what is its name?', 'what is its extension?', list what is inside a folder, and read or write the file — all with short methods.\n\n`shutil` is the 'copy / move / delete a whole folder' helper. `os` gives environment variables (`os.environ`) and old-style functions (`os.path.join`, `os.listdir`).",
  docs: "The docs describe `pathlib` as 'Object-oriented filesystem paths'. A **PurePath** only manipulates strings (never touches the disk); a **Path** can do I/O. `Path.glob(pattern)` yields matching paths lazily (it returns an *iterator*, so wrap with `list()` to see it). 'Return a new path' means the original `Path` is never changed (paths are immutable).",
  terms: [["absolute vs relative path", "Absolute starts at the root (`/home/x`); relative starts from the current working directory."], ["cwd", "Current working directory: where relative paths begin."], ["parent / name / stem / suffix", "`/a/b/report.csv` → parent `/a/b`, name `report.csv`, stem `report`, suffix `.csv`."], ["glob", "Pattern matching on names: `*.csv`, `**/*.py` (the `**` goes into subfolders)."], ["exist_ok=True", "Do not crash if the folder already exists."], ["parents=True", "Create missing parent folders too (like `mkdir -p`)."], ["iterator / generator", "Produces items one at a time; wrap in `list()` to see all."], ["encoding", "How text is stored as bytes. Use `encoding='utf-8'`."]],
  fns: [
    ["Path('a') / 'b' / 'c.txt'", "Join path pieces with `/`.", "No more fragile string gluing or wrong slashes.", "Every data pipeline building output paths like `out / date / 'report.csv'`."],
    ["p.exists() / is_file() / is_dir()", "Ask what is at that address.", "Avoid crashing on missing files; decide what to do.", "Check an input file arrived before processing."],
    ["p.mkdir(parents=True, exist_ok=True)", "Create a folder (and parents) safely.", "Safe to run twice.", "Creating dated output folders for reports."],
    ["p.read_text(encoding='utf-8') / p.write_text(s)", "Read or write a whole text file in one call.", "Simplest file I/O.", "Config files, small logs, generated HTML."],
    ["p.glob('*.csv') / p.rglob('*.csv')", "Find files by pattern (rglob also searches subfolders).", "Process 'all files that look like this'.", "Batch-processing every invoice in a folder."],
    ["p.rename(new) / p.with_suffix('.txt') / p.unlink()", "Rename/move a file, change extension, delete a file.", "Organising files.", "Archiving processed files, batch renaming."],
    ["shutil.copy / copytree / move / rmtree / make_archive", "Copy files or whole folders, move, delete folder trees, make zip.", "pathlib cannot copy; shutil can.", "Backups, deployments, packaging outputs."],
    ["os.environ.get('NAME') / os.getcwd()", "Read environment variables / current folder.", "Secrets and settings live in env vars, not in code.", "API keys, DB passwords in production."],
  ],
  ind: ["Data engineers glob a landing folder for new files, process them, then move them to `processed/` with `shutil.move`.", "Settings like database URLs come from `os.environ` so the same code runs on a laptop and a server."],
  ex: [
    ["Build and inspect a path", r`from pathlib import Path

p = Path("reports") / "2026" / "sales.csv"
print(p)
print("name  :", p.name)
print("stem  :", p.stem)
print("suffix:", p.suffix)
print("parent:", p.parent)
print(p.with_suffix(".xlsx"))`, "Nothing touched the disk. These are just string-aware operations."],
    ["Create folders, write, read", r`from pathlib import Path

out = Path("demo_out") / "notes"
out.mkdir(parents=True, exist_ok=True)

f = out / "hello.txt"
f.write_text("line 1\nline 2\n", encoding="utf-8")
print(f.exists(), f.stat().st_size, "bytes")
print(f.read_text(encoding="utf-8"))`, "In this app the 'disk' is a temporary in-browser file system; on your computer it's real. The code is identical."],
    ["Find files with glob", r`from pathlib import Path

base = Path("demo_out"); base.mkdir(exist_ok=True)
for n in ["a.csv", "b.csv", "c.txt"]:
    (base / n).write_text("x")

print(sorted(p.name for p in base.glob("*.csv")))
print([p.suffix for p in base.iterdir()])`, "`glob` returns a generator, so we loop over it or wrap with `sorted()` / `list()`."],
    ["Copy, move, archive with shutil", r`import shutil
from pathlib import Path

src = Path("demo_out"); src.mkdir(exist_ok=True)
(src / "a.txt").write_text("hi")
shutil.copy(src / "a.txt", src / "copy_of_a.txt")
shutil.move(str(src / "copy_of_a.txt"), str(src / "moved.txt"))
zip_path = shutil.make_archive("demo_backup", "zip", root_dir=str(src))
print(zip_path, sorted(p.name for p in src.iterdir()))`, "`make_archive` creates a zip of a folder: handy for backups."],
  ],
  err: [["FileNotFoundError: [Errno 2] No such file or directory", "Path is wrong or the folder does not exist. Print `Path.cwd()` and `p.resolve()`."], ["FileExistsError: [Errno 17] File exists", "`mkdir` on an existing folder. Add `exist_ok=True`."], ["PermissionError: [Errno 13]", "The OS refuses: file open elsewhere, read-only, or protected folder."], ["UnicodeDecodeError: 'charmap' codec can't decode", "Wrong encoding. Pass `encoding='utf-8'` (or the file's real encoding)."], ["TypeError: unsupported operand type(s) for /: 'str' and 'str'", "Only a `Path` supports `/`. Start with `Path('a') / 'b'`."]],
  pr: [["Create a folder `inbox`, put three text files in it, then print only the names ending in `.txt` in alphabetical order.", "from pathlib import Path\n# your code here\n", "Use `mkdir(exist_ok=True)`, `write_text`, and `sorted(p.name for p in folder.glob('*.txt'))`.", "from pathlib import Path\nbox = Path('inbox'); box.mkdir(exist_ok=True)\nfor n in ['b.txt','a.txt','c.log']:\n    (box / n).write_text('x')\nprint(sorted(p.name for p in box.glob('*.txt')))"]],
  quiz: [["Which creates missing parent folders and doesn't crash if it exists?", ["p.mkdir()", "p.mkdir(parents=True, exist_ok=True)", "p.create()", "os.make(p)"], 1, "Both flags together are the safe default."], ["`Path('a') / 'b'` returns…", ["A string 'a/b'", "A new Path", "An error", "A file"], 1, "Paths are immutable: operations return new Path objects."], ["Which tool copies a whole folder tree?", ["pathlib", "shutil.copytree", "os.path", "json"], 1, "shutil is for high-level file operations."]],
});

L({
  id: "fileformats", mod: "stdlib", t: "csv, json, xml & zipfile", pip: "built in — no install",
  tag: "Read, write and package the most common data and document formats.",
  why: "Data rarely arrives as Python lists. It arrives as CSV exports, JSON from APIs, XML feeds and zip bundles. These four modules translate between 'text on disk' and Python objects (and back).",
  plain: "- **CSV**: a spreadsheet as text, one row per line, commas between cells.\n- **JSON**: nested dictionaries/lists as text; the language of web APIs.\n- **XML**: tags inside tags (`<book><title>…</title></book>`); older but still everywhere (feeds, configs, Office files).\n- **zipfile**: put many files into one `.zip`, or read them back.",
  docs: "`csv.reader` returns each row as a **list of strings**; `csv.DictReader` returns each row as a **dict** keyed by the header. The docs insist on opening CSV files with `newline=''` so line endings are handled correctly. `json.loads` parses a *string*; `json.load` reads a *file object*; `dumps`/`dump` do the reverse (the *s* means *string*). `xml.etree.ElementTree` models XML as a tree of **Element** objects with `.tag`, `.attrib`, `.text`.",
  terms: [["dialect / delimiter", "CSV flavour: the separator may be `;` or tab, not only a comma."], ["serialize / deserialize", "Turn objects into text/bytes / turn text/bytes back into objects."], ["load vs loads", "`load` = from a file; `loads` = from a **s**tring."], ["Element / attrib / text", "In XML: a tag, its attributes (`id='3'`), and the text inside."], ["XPath-like find()", "ElementTree's `find('a/b')` / `findall('.//item')` search inside the tree."], ["context manager (`with`)", "Automatically closes the file/zip when the block ends."], ["indent=2", "Pretty-print JSON for humans."], ["ensure_ascii=False", "Keep non-English letters readable in JSON output."]],
  fns: [
    ["csv.DictReader(f) / csv.DictWriter(f, fieldnames)", "Read/write CSV using column names.", "Code stays readable: `row['price']` instead of `row[3]`.", "Importing bank exports, product feeds."],
    ["json.loads(s) / json.dumps(obj, indent=2)", "String ↔ Python object.", "Every API and config file speaks JSON.", "Reading API responses, saving settings."],
    ["json.load(f) / json.dump(obj, f)", "Same, straight from/to a file.", "Persist data between runs.", "Caching results to disk."],
    ["ET.fromstring(text) / root.findall('.//x')", "Parse XML and search it.", "Read feeds and legacy systems.", "RSS, SOAP, government data, Office document internals."],
    ["zipfile.ZipFile(path).extractall(dest) / .write()", "Unzip or create zips.", "Ship many files as one.", "Receiving data bundles, emailing reports."],
  ],
  ind: ["Nightly jobs download a zip, unzip, read CSVs with `DictReader`, call an API (JSON), and write results.", "Excel `.xlsx` files are secretly zips of XML. `zipfile` + `ElementTree` can open them, which is how libraries like openpyxl work."],
  ex: [
    ["CSV: text ↔ rows", r`import csv, io

text = "name,qty,price\nPen,10,1.5\nBook,3,12\n"
for row in csv.DictReader(io.StringIO(text)):
    print(row["name"], float(row["price"]) * int(row["qty"]))

out = io.StringIO()
w = csv.DictWriter(out, fieldnames=["name", "total"])
w.writeheader()
w.writerow({"name": "Pen", "total": 15})
print(out.getvalue())`, "`io.StringIO` is a file made of text in memory, so the example needs no disk. With a real file you write `open('x.csv', newline='', encoding='utf-8')`. Note values come back as **strings**: convert with `float()`/`int()`."],
    ["JSON: nested data", r`import json

s = '{"user": {"name": "Asha", "tags": ["py", "data"]}, "active": true, "score": null}'
d = json.loads(s)
print(d["user"]["tags"][0], d["active"], d["score"])

print(json.dumps(d, indent=2))
print(json.dumps({"city": "München"}, ensure_ascii=False))`, "JSON `true`/`null` become Python `True`/`None`. `indent=2` pretty-prints."],
    ["XML: a tree of elements", r`import xml.etree.ElementTree as ET

xml = """<library>
  <book id="1"><title>Dune</title><year>1965</year></book>
  <book id="2"><title>Emma</title><year>1815</year></book>
</library>"""
root = ET.fromstring(xml)
for b in root.findall("book"):
    print(b.attrib["id"], b.find("title").text, int(b.find("year").text))`, "`.attrib` is a dict of attributes; `.text` is the text between tags."],
    ["zipfile: bundle and unbundle", r`import zipfile, io

buf = io.BytesIO()
with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("a.txt", "hello " * 100)
    z.writestr("data/b.csv", "x,y\n1,2\n")

with zipfile.ZipFile(buf) as z:
    print(z.namelist())
    print(z.read("data/b.csv").decode())
    print([i.file_size for i in z.infolist()])`, "`BytesIO` = a file of bytes in memory. A real zip would use a path."],
  ],
  err: [["json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes", "JSON needs double quotes. Python-style `{'a': 1}` is not valid JSON."], ["KeyError: 'price'", "The header differs (extra spaces, different case). Print `reader.fieldnames`."], ["_csv.Error: field larger than field limit", "A cell is huge or quotes are broken. Check the delimiter/quoting."], ["xml.etree.ElementTree.ParseError: not well-formed", "Unclosed tag or stray `&`. XML is strict."], ["TypeError: Object of type datetime is not JSON serializable", "JSON has no date type: convert with `str()` or `default=str`."]],
  pr: [["Given the JSON text below, print the total of all `qty` values.", "import json\ntext = '{\"items\": [{\"qty\": 2}, {\"qty\": 5}, {\"qty\": 1}]}'\n# your code here\n", "`json.loads(text)['items']` then `sum(i['qty'] for i in ...)`.", "import json\ntext = '{\"items\": [{\"qty\": 2}, {\"qty\": 5}, {\"qty\": 1}]}'\nprint(sum(i['qty'] for i in json.loads(text)['items']))"]],
  quiz: [["`json.loads` reads from…", ["A file object", "A string", "A URL", "A zip"], 1, "The trailing **s** stands for string."], ["`csv.DictReader` gives each row as a…", ["list", "dict", "tuple", "set"], 1, "Dict keyed by the header names."]],
});

L({
  id: "datetime", mod: "stdlib", t: "datetime, time & zoneinfo", pip: "built in — no install",
  tag: "Dates, times, durations and time zones, without the classic mistakes.",
  why: "Dates are hard: months differ, years leap, clocks change, and a 'time' means different things in Delhi and London. These modules give you correct arithmetic and conversion so you never count days by hand.",
  plain: "- `date` = a calendar day. `time` = clock time. `datetime` = both together.\n- `timedelta` = a *length* of time (3 days, 2 hours).\n- Subtract two datetimes → timedelta. Add a timedelta to a datetime → new datetime.\n- **Naive** datetimes have no time zone; **aware** ones do. Always store/compute in UTC and convert only for display.\n- `time` module: the clock as a number (`time.time()` = seconds since 1970) and `sleep`.",
  docs: "The docs call a datetime without time-zone info **naive** and one with it **aware**; mixing them in comparisons raises `TypeError`. `strftime(format)` turns a datetime into text; `strptime(text, format)` parses text into a datetime. `zoneinfo.ZoneInfo('Asia/Kolkata')` uses the IANA time-zone database. 'Epoch' is the reference instant 1970-01-01 00:00 UTC.",
  terms: [["naive / aware", "Without / with time-zone information."], ["UTC", "The universal reference time. Store times in UTC."], ["epoch / timestamp", "Seconds since 1970-01-01 UTC."], ["strftime / strptime", "Format-to-text / parse-from-text, using codes like `%Y-%m-%d %H:%M`."], ["ISO 8601", "The standard text form: `2026-12-01T10:44:00+05:30`."], ["IANA name", "Zone names like `Asia/Kolkata`, `Europe/London`."], ["DST", "Daylight saving time; why offsets change over the year."], ["timedelta", "A duration, with `.days`, `.seconds`, `.total_seconds()`."]],
  fns: [
    ["datetime.now(tz) / datetime.utcnow()", "The current moment (prefer passing a time zone).", "Timestamping events.", "Log lines, audit trails."],
    ["d1 - d2 / d + timedelta(days=7)", "Differences and shifts.", "'How many days overdue?', 'due in a week'.", "Invoices, SLAs, subscriptions."],
    ["dt.strftime('%d %b %Y') / datetime.strptime(s, fmt)", "Format / parse text dates.", "Reports show friendly dates; files contain text dates.", "Parsing CSV dates; printing report headers."],
    ["dt.isoformat() / datetime.fromisoformat(s)", "Standard text round-trip.", "The safest way to store dates as text.", "APIs and JSON."],
    ["ZoneInfo('Asia/Kolkata') / dt.astimezone(zone)", "Attach/convert time zones.", "Show each user their local time.", "Global apps, meeting schedulers."],
    ["time.time() / time.perf_counter() / time.sleep(s)", "A raw timestamp / a precise stopwatch / pause.", "Measure how long code takes; wait between retries.", "Benchmarks, rate limiting, polling."],
  ],
  ind: ["Servers store everything in UTC; the front end converts to the user's zone.", "Finance and logistics compute business days, due dates and ageing buckets with `timedelta`."],
  ex: [
    ["Dates and durations", r`from datetime import date, datetime, timedelta

d = date(2026, 12, 1)
print(d.strftime("%A, %d %B %Y"))
due = d + timedelta(days=45)
print("due:", due, "in", (due - d).days, "days")

start = datetime(2026, 12, 1, 9, 30)
end = datetime(2026, 12, 1, 17, 15)
print("worked:", end - start)
print((end - start).total_seconds() / 3600, "hours")`, "`date - date` gives a `timedelta`. `.total_seconds()` converts it to a number."],
    ["Text ↔ datetime", r`from datetime import datetime

s = "01/12/2026 14:05"
dt = datetime.strptime(s, "%d/%m/%Y %H:%M")
print(dt, "->", dt.isoformat())
print(dt.strftime("%b %d, %Y at %I:%M %p"))
print(datetime.fromisoformat("2026-12-01T10:44:00"))`, "Format codes: `%d` day, `%m` month, `%Y` 4-digit year, `%H` hour 24h, `%M` minute, `%b` short month name."],
    ["Time zones done right", r`from datetime import datetime, timezone
from zoneinfo import ZoneInfo

utc_now = datetime(2026, 12, 1, 5, 14, tzinfo=timezone.utc)
for name in ["Asia/Kolkata", "Europe/London", "America/New_York", "Asia/Tokyo"]:
    print(f"{name:18}", utc_now.astimezone(ZoneInfo(name)).strftime("%Y-%m-%d %H:%M %Z"))`, "Compute in UTC, then `astimezone()` just for display."],
    ["Stopwatch", r`import time

t0 = time.perf_counter()
total = sum(i * i for i in range(1_000_000))
t1 = time.perf_counter()
print(total)
print(f"took {t1 - t0:.3f} s")
time.sleep(0.2)
print("woke up")`, "`perf_counter` is the right clock for timing code; `time.time` is for wall-clock timestamps."],
  ],
  err: [["TypeError: can't compare offset-naive and offset-aware datetimes", "One has a time zone, one doesn't. Make both aware (or both naive)."], ["ValueError: time data '...' does not match format '...'", "The format string doesn't match the text. Check day/month order and separators."], ["ZoneInfoNotFoundError: 'No time zone found with key X'", "Misspelt IANA name, or tzdata missing on the system (`pip install tzdata`)."], ["OverflowError / ValueError: day is out of range for month", "Impossible date such as Feb 30."]],
  pr: [["How many days are there between 2026-12-01 and 2027-03-15?", "from datetime import date\n# your code here\n", "Subtract two `date` objects and read `.days`.", "from datetime import date\nprint((date(2027, 3, 15) - date(2026, 12, 1)).days)"]],
  quiz: [["Best practice for storing times?", ["Local time", "UTC", "Text like 'Tuesday'", "Seconds since boot"], 1, "Store in UTC; convert to local for display."], ["`strptime` does what?", ["datetime → text", "text → datetime", "sleeps", "adds days"], 1, "p = parse (text in, datetime out)."]],
});

L({
  id: "re", mod: "stdlib", t: "re — regular expressions", pip: "built in — no install",
  tag: "Describe the shape of text and let Python find, check or extract it.",
  why: "Plain `in` or `split` cannot answer 'find every email address' or 'is this a valid phone number?'. A regular expression describes a *pattern*, so one line replaces pages of string-slicing code.",
  plain: "A regex is a mini-language of symbols:\n\n- `\\d` a digit, `\\w` a letter/digit/underscore, `\\s` whitespace, `.` any character.\n- `+` one or more, `*` zero or more, `?` optional, `{3}` exactly three.\n- `[abc]` one of a, b, c. `[a-z]` a range. `^` start, `$` end.\n- `( )` makes a **group** to capture a piece.\n\nPython functions: `search` (find the first match), `findall` (all matches), `sub` (replace), `match`/`fullmatch` (must match at the start / the whole thing).",
  docs: "The docs write patterns as **raw strings** `r'\\d+'` so backslashes are not eaten by Python. `re.search` returns a **match object** or `None` — always test it before using `.group()`. **Greedy** quantifiers grab as much as possible; add `?` for **non-greedy**. `re.compile` pre-builds a pattern object for reuse; flags like `re.I` (ignore case) and `re.VERBOSE` change behaviour.",
  terms: [["raw string r'...'", "A string where backslashes are literal: essential for regex."], ["match object", "The result of a successful search; has `.group()`, `.start()`, `.span()`."], ["group (…)", "Parentheses capture part of the match: `m.group(1)`."], ["named group (?P<name>…)", "Capture by name: `m['name']`."], ["greedy / non-greedy", "Take as much as possible / as little as possible (`.+?`)."], ["anchor ^ $", "Start / end of the text."], ["flag re.I / re.M", "Ignore case / multi-line behaviour."], ["lookahead (?=…)", "Match only if followed by something, without consuming it."]],
  fns: [
    ["re.search(p, s)", "First match anywhere, or None.", "Find a piece of text.", "Pull an order number out of an email subject."],
    ["re.findall(p, s) / re.finditer", "All matches as a list / iterator of match objects.", "Extract everything that looks like X.", "Collect all URLs or prices on a page."],
    ["re.sub(p, repl, s)", "Replace matches.", "Clean and normalise text.", "Mask card numbers, strip HTML tags, collapse spaces."],
    ["re.fullmatch(p, s)", "True only if the *entire* string fits.", "Validation.", "Checking pincodes, IDs, plate numbers."],
    ["re.compile(p, flags)", "Pre-build a reusable pattern.", "Faster and tidier in loops.", "Parsing millions of log lines."],
    ["re.split(p, s)", "Split on a pattern.", "Split on 'comma or semicolon plus any spaces'.", "Tokenising messy input."],
  ],
  ind: ["Log analysis: extract timestamp, level and message from each log line.", "Data cleaning: normalise phone numbers and strip stray characters before loading into a database.", "Warning from veterans: for HTML/JSON/CSV use a real parser, not regex."],
  ex: [
    ["Search and groups", r`import re

text = "Order #A-1042 shipped on 2026-12-01 to asha@example.com"
m = re.search(r"#([A-Z])-(\d+)", text)
if m:
    print(m.group(0), m.group(1), m.group(2))

date = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", text)
print(date["y"], date["m"], date["d"])`, "Always check `if m:` because `search` returns `None` when nothing matches."],
    ["Find all", r`import re

text = "Call 98765-43210 or 91234-56789; mail a@b.com, x.y@z.org"
print(re.findall(r"\d{5}-\d{5}", text))
print(re.findall(r"[\w.]+@[\w.]+\.\w+", text))`, "`findall` returns a list of strings (or tuples when your pattern has groups)."],
    ["Replace and validate", r`import re

print(re.sub(r"\s+", " ", "too    many\n\n spaces"))
print(re.sub(r"\d(?=\d{4})", "*", "4111111111111234"))   # mask all but last 4

for pin in ["560001", "56001", "56000A"]:
    print(pin, bool(re.fullmatch(r"\d{6}", pin)))`, "`(?=…)` is a lookahead: 'a digit followed by 4 more digits'."],
    ["Greedy vs non-greedy", r`import re

html = "<b>bold</b> and <i>italic</i>"
print(re.findall(r"<.+>", html))     # greedy: grabs too much
print(re.findall(r"<.+?>", html))    # non-greedy: stops at first >
print(re.findall(r"<(\w+)>", html))`, "Greedy matching is the number-one regex surprise. Add `?` after the quantifier to make it lazy."],
  ],
  err: [["re.error: bad escape \\d at position 0", "You forgot the raw-string `r` prefix, or the pattern is malformed."], ["AttributeError: 'NoneType' object has no attribute 'group'", "`search` found nothing and returned `None`. Test `if m:` first."], ["re.error: unterminated character set / missing )", "Unbalanced `[` or `(`. Count your brackets."], ["It matches too much", "Quantifiers are greedy. Use `+?`, or a more specific character class like `[^>]+`."]],
  pr: [["Extract every number (including decimals like 3.5) from the sentence and print them as a list of floats.", "import re\ns = 'Bought 3 pens at 12.5 and 2 books at 80'\n# your code here\n", "Pattern `\\d+(?:\\.\\d+)?` then `float()` each match.", "import re\ns = 'Bought 3 pens at 12.5 and 2 books at 80'\nprint([float(x) for x in re.findall(r'\\d+(?:\\.\\d+)?', s)])"]],
  quiz: [["Why write patterns as r'...'?", ["Faster", "So backslashes stay literal", "Required by Python 3", "It adds colours"], 1, "Without `r`, Python may interpret `\\d` or `\\b` before regex sees it."], ["`re.search` finds nothing. It returns…", ["''", "[]", "None", "False"], 2, "A match object or `None`."]],
});

L({
  id: "logging", mod: "stdlib", t: "logging", pip: "built in — no install",
  tag: "A proper diary for your program: levels, timestamps, files — instead of scattered print().",
  why: "`print` is fine on day one. In real systems you need to know *when*, *how serious*, and *where* something happened — after the fact, sometimes weeks later, on a server nobody is watching. Logging gives levels (so you can turn noise on/off), timestamps, and destinations (console, file, remote service).",
  plain: "You write `logger.info('loaded 500 rows')` or `logger.error('payment failed')`. A **level** says how important it is. A **handler** decides where it goes (screen, file). A **formatter** decides how it looks. You set it up once at startup with `basicConfig`.",
  docs: "The docs describe a hierarchy: **loggers** (named, form a tree by dots), **handlers** (send records somewhere), **formatters** (layout), **filters**. The **level** threshold lets a record through only if its level is at or above it: `DEBUG < INFO < WARNING < ERROR < CRITICAL`. Convention: `logger = logging.getLogger(__name__)` at the top of every module. `logger.exception()` logs an error *with* the traceback.",
  terms: [["level", "Severity: DEBUG, INFO, WARNING, ERROR, CRITICAL."], ["logger", "The object you call: `logger.info(...)`."], ["handler", "Where records go: StreamHandler (console), FileHandler, RotatingFileHandler…"], ["formatter", "Layout string: `%(asctime)s %(levelname)s %(message)s`."], ["record", "One log event with all its details."], ["propagate", "Whether a child logger passes records up to its parent."], ["lazy formatting", "`logger.info('x=%s', x)` formats only if the message will be emitted."]],
  fns: [
    ["logging.basicConfig(level=..., format=..., filename=...)", "One-line setup at program start.", "Choose threshold, layout and destination.", "First lines of nearly every script."],
    ["logging.getLogger(__name__)", "Get a named logger for this module.", "You can later turn one module's logs up or down.", "Library and application code."],
    ["logger.debug / info / warning / error / critical", "Emit a message at a level.", "Separate detail from alerts.", "INFO for milestones, ERROR for failures."],
    ["logger.exception('msg')", "Log an error plus the full traceback (inside `except`).", "You keep the stack trace for later diagnosis.", "Background jobs and APIs."],
    ["RotatingFileHandler(path, maxBytes, backupCount)", "Log to files that roll over.", "Disks don't fill up.", "Long-running services."],
  ],
  ind: ["Production logs are shipped to Splunk/ELK/CloudWatch; engineers search them to debug incidents.", "Levels let you run with INFO normally and flip to DEBUG for one hour when chasing a bug."],
  ex: [
    ["Set up and use", r`import logging, sys

logging.basicConfig(
    level=logging.INFO, stream=sys.stdout, force=True,
    format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
)
log = logging.getLogger("shop.orders")

log.debug("not shown: level is INFO")
log.info("loaded %d orders", 120)
log.warning("stock low for %s", "pen")
log.error("payment failed for order %s", 1042)`, "DEBUG is hidden because the threshold is INFO. `%s`/`%d` placeholders are filled lazily."],
    ["Exceptions with traceback", r`import logging, sys
logging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True, format="%(levelname)s: %(message)s")
log = logging.getLogger("job")

def divide(a, b):
    return a / b

try:
    divide(1, 0)
except ZeroDivisionError:
    log.exception("division failed")   # includes the traceback
log.info("job continues")`, "`log.exception` = `log.error` + traceback. The job keeps running."],
    ["Two destinations, two levels", r`import logging, sys, io

log = logging.getLogger("demo"); log.setLevel(logging.DEBUG); log.handlers.clear()
console = logging.StreamHandler(sys.stdout); console.setLevel(logging.WARNING)
buf = io.StringIO(); file_like = logging.StreamHandler(buf)    # stand-in for FileHandler
fmt = logging.Formatter("%(levelname)s %(message)s")
for h in (console, file_like):
    h.setFormatter(fmt); log.addHandler(h)

log.debug("detail for the file only")
log.error("serious: shown in both")
print("--- 'file' contents ---"); print(buf.getvalue())`, "One logger, two handlers with different thresholds: quiet console, detailed file."],
  ],
  err: [["Nothing is printed", "The default level is WARNING, so `info()` is hidden. Set `level=logging.INFO` with `basicConfig`."], ["Messages appear twice", "Handlers added twice, or the logger propagates to root as well. Add handlers once."], ["basicConfig seems ignored", "It does nothing if the root logger already has handlers. Use `force=True` (3.8+)."]],
  pr: [["Configure logging at INFO and log one INFO and one ERROR message with your name in them.", "import logging, sys\n# your code here\n", "`basicConfig(level=logging.INFO, stream=sys.stdout, force=True)` then `logging.info(...)`.", "import logging, sys\nlogging.basicConfig(level=logging.INFO, stream=sys.stdout, force=True)\nlogging.info('hello from %s', 'Asha')\nlogging.error('something broke')"]],
  quiz: [["Which level is the default threshold?", ["DEBUG", "INFO", "WARNING", "ERROR"], 2, "Root logger defaults to WARNING."], ["Which method also records the traceback?", ["log.error", "log.info", "log.exception", "log.debug"], 2, "Use `exception()` inside an `except` block."]],
});

L({
  id: "subprocess", mod: "stdlib", t: "subprocess & argparse", pip: "built in — no install", browser: "partial",
  tag: "Run other programs from Python, and let your script accept options from the command line.",
  why: "Automation glues tools together: run `git`, call `ffmpeg`, execute a shell command. `subprocess` does that safely. `argparse` turns your script into a real command-line tool (`python tool.py data.csv --limit 10`) with `--help` generated for free.",
  plain: "- `subprocess.run([...])` starts another program, waits, and gives you its output and exit code.\n- `argparse` reads what the user typed after the script name, checks it, converts types and prints nice errors.\n\n**In this app:** a browser cannot start programs, so `subprocess` is study-only here. `argparse` runs fine because we can hand it a list of arguments.",
  docs: "`subprocess.run(args, capture_output=True, text=True, check=True)` returns a **CompletedProcess** with `.returncode`, `.stdout`, `.stderr`. The docs strongly recommend passing a **list** (not a string) and avoiding `shell=True` with untrusted input (**shell injection**). In `argparse`, an **argument** is *positional* (required) or an **option** like `--limit` (usually optional), defined with `add_argument` and parsed by `parse_args`.",
  terms: [["return code / exit status", "0 = success; non-zero = failure."], ["stdout / stderr", "Normal output / error output of a program."], ["check=True", "Raise `CalledProcessError` if the program fails."], ["shell=True", "Run through the shell. Convenient but risky with user input."], ["positional argument", "Required value given by position."], ["option / flag", "`--name value` or `--verbose` (a switch)."], ["action='store_true'", "Makes a flag that is True when present."], ["sys.argv", "The raw list of command-line words."]],
  fns: [
    ["subprocess.run(['git','status'], capture_output=True, text=True, check=True)", "Run a program and collect its text output.", "Reuse any existing tool from Python.", "Build scripts, deployments, media conversion, calling `git`/`docker`."],
    ["subprocess.Popen(...)", "Start a program without waiting; stream its output.", "Long-running processes.", "Launching servers or tailing logs."],
    ["argparse.ArgumentParser(description=...)", "Create the parser.", "Generates `--help` automatically.", "Every CLI tool."],
    ["parser.add_argument('--limit', type=int, default=10, help='...')", "Declare an option.", "Validation and type conversion built in.", "Data scripts with `--date`, `--env`, `--dry-run`."],
    ["parser.parse_args(argv=None)", "Read and validate; pass a list to test.", "You get an object: `args.limit`.", "Entry point of scripts."],
  ],
  ind: ["DevOps scripts wrap `git`, `docker`, `kubectl` with subprocess.", "Data teams turn notebooks into `python job.py --date 2026-12-01` command-line jobs so schedulers can run them."],
  ex: [
    ["argparse (runs here)", r`import argparse

parser = argparse.ArgumentParser(description="Summarise a file")
parser.add_argument("path", help="file to read")
parser.add_argument("--limit", type=int, default=10, help="rows to show")
parser.add_argument("--verbose", action="store_true")

# normally: args = parser.parse_args()  (reads what the user typed)
args = parser.parse_args(["data.csv", "--limit", "5", "--verbose"])
print(args.path, args.limit, args.verbose)
parser.print_help()`, "We pass a list to `parse_args` so we can test without a terminal. Notice `--help` text was generated for us."],
    ["Argument errors are friendly", r`import argparse
p = argparse.ArgumentParser(prog="tool", exit_on_error=False)
p.add_argument("--limit", type=int)
try:
    p.parse_args(["--limit", "abc"])
except argparse.ArgumentError as e:
    print("error:", e)`, "`type=int` rejects non-numbers before your code runs."],
    ["subprocess (study mode)", r`import subprocess

result = subprocess.run(
    ["python", "--version"],
    capture_output=True, text=True, check=True,
)
print("exit code:", result.returncode)
print("output  :", result.stdout.strip() or result.stderr.strip())

# Never do this with user input:
#   subprocess.run(f"ls {user_text}", shell=True)   # shell injection risk`, "This will fail in the browser (no programs to start) — copy it to your computer to run it. The rule to remember: pass a **list**, not a string."],
  ],
  err: [["FileNotFoundError: [Errno 2] No such file or directory: 'git'", "The program is not installed or not on PATH."], ["subprocess.CalledProcessError: Command ... returned non-zero exit status 1", "The program failed and you used `check=True`. Read `e.stderr`."], ["usage: tool [-h] ... error: the following arguments are required: path", "You did not pass a required positional argument."], ["TypeError: expected str, bytes or os.PathLike object, not list", "Mixing list and string forms. With `shell=False` pass a list."]],
  pr: [["Create a parser with a required `name` and an optional `--times` (int, default 1). Parse `['Asha', '--times', '3']` and print the greeting that many times.", "import argparse\n# your code here\n", "Use `type=int, default=1` and a `for` loop.", "import argparse\np = argparse.ArgumentParser()\np.add_argument('name')\np.add_argument('--times', type=int, default=1)\na = p.parse_args(['Asha', '--times', '3'])\nfor _ in range(a.times):\n    print('Hello', a.name)"]],
  quiz: [["Safest way to call a program with user input?", ["shell=True with an f-string", "A list of arguments, shell=False", "os.system", "eval"], 1, "A list prevents shell injection."], ["What does `check=True` do?", ["Prints output", "Raises if exit code is non-zero", "Runs faster", "Hides errors"], 1, "It converts failures into exceptions."]],
});

L({
  id: "sqlite3", mod: "stdlib", t: "sqlite3", pip: "built in — no install",
  tag: "A full SQL database in a single file (or in memory), with zero setup.",
  why: "Lists and dicts vanish when the program ends and get slow with big data. A database stores data permanently and lets you ask questions in SQL ('total sales per city, highest first'). SQLite needs no server: the database *is* a file. Perfect for apps, prototypes, caching, and learning SQL.",
  plain: "Steps: **connect** → get a **cursor** → **execute** SQL → (for changes) **commit** → **fetch** results. Always pass values with `?` placeholders instead of gluing text into the SQL, otherwise you invite **SQL injection**.",
  docs: "The docs describe `sqlite3` as a DB-API 2.0 interface: a **Connection** manages the transaction, a **Cursor** runs statements. `with conn:` commits on success and rolls back on error (it does *not* close the connection). **Placeholders** (`?` or `:name`) bind parameters safely. `conn.row_factory = sqlite3.Row` lets you read columns by name. `':memory:'` creates a temporary database in RAM.",
  terms: [["connection / cursor", "The link to the database / the object that runs SQL and holds results."], ["transaction", "A group of changes applied all-or-nothing."], ["commit / rollback", "Save the changes / undo them."], ["placeholder ? / :name", "A safe slot where a value is inserted."], ["SQL injection", "Attack where input text becomes SQL code. Placeholders prevent it."], ["row_factory", "Controls how rows are returned (tuples, dict-like Rows)."], ["primary key", "A column uniquely identifying each row."], ["executemany", "Run one statement for many value sets."]],
  fns: [
    ["sqlite3.connect('app.db') / ':memory:'", "Open or create a database.", "No server to install.", "Mobile apps, desktop tools, caches, tests."],
    ["conn.execute(sql, params)", "Run one statement with safe parameters.", "The core call.", "Everything."],
    ["conn.executemany(sql, rows)", "Insert/update many rows at once.", "Much faster than a Python loop.", "Bulk loading CSV data."],
    ["cur.fetchone() / fetchall() / iterate the cursor", "Read results.", "Get data back into Python.", "Reports."],
    ["with conn: …", "Auto-commit or rollback.", "Keeps data consistent.", "Any multi-step update (transfer money = two updates)."],
    ["conn.row_factory = sqlite3.Row", "Access columns by name.", "Readable code.", "APIs returning JSON."],
  ],
  ind: ["Every phone app (WhatsApp, Chrome) uses SQLite inside. It is arguably the most-deployed database on Earth.", "Data teams use SQLite files as tidy, queryable data packages and in unit tests as a stand-in for bigger databases."],
  ex: [
    ["Create, insert, query", r`import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE sales(city TEXT, item TEXT, qty INTEGER, price REAL)")
rows = [("Pune", "pen", 10, 1.5), ("Pune", "book", 2, 12.0),
        ("Delhi", "pen", 5, 1.5), ("Delhi", "bag", 1, 40.0)]
con.executemany("INSERT INTO sales VALUES (?, ?, ?, ?)", rows)
con.commit()

for r in con.execute("SELECT * FROM sales"):
    print(r)`, "`?` placeholders are filled from the tuple. `:memory:` means nothing is saved to disk."],
    ["Ask questions with SQL", r`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE sales(city TEXT, item TEXT, qty INTEGER, price REAL)")
con.executemany("INSERT INTO sales VALUES (?,?,?,?)", [("Pune","pen",10,1.5),("Pune","book",2,12.0),("Delhi","pen",5,1.5),("Delhi","bag",1,40.0)])

q = """SELECT city, SUM(qty*price) AS revenue
       FROM sales GROUP BY city ORDER BY revenue DESC"""
for city, revenue in con.execute(q):
    print(f"{city:6} {revenue:8.2f}")`, "`GROUP BY` + `SUM` is the SQL twin of pandas `groupby().sum()`."],
    ["Safe parameters, names, transactions", r`import sqlite3
con = sqlite3.connect(":memory:"); con.row_factory = sqlite3.Row
con.execute("CREATE TABLE acct(name TEXT PRIMARY KEY, bal REAL)")
con.executemany("INSERT INTO acct VALUES (?,?)", [("A", 100), ("B", 50)])

def transfer(src, dst, amt):
    with con:                                   # commit or rollback together
        con.execute("UPDATE acct SET bal = bal - ? WHERE name = ?", (amt, src))
        if con.execute("SELECT bal FROM acct WHERE name=?", (src,)).fetchone()["bal"] < 0:
            raise ValueError("insufficient funds")
        con.execute("UPDATE acct SET bal = bal + ? WHERE name = ?", (amt, dst))

transfer("A", "B", 30)
try:
    transfer("A", "B", 500)
except ValueError as e:
    print("rejected:", e)
print([dict(r) for r in con.execute("SELECT * FROM acct")])`, "The failed transfer rolled back automatically, so balances stayed correct."],
  ],
  err: [["sqlite3.OperationalError: no such table: x", "Table not created yet, or you connected to a different database file."], ["sqlite3.IntegrityError: UNIQUE constraint failed", "You inserted a duplicate of a unique/primary key value."], ["sqlite3.ProgrammingError: Incorrect number of bindings supplied", "Number of `?` does not equal the number of values."], ["sqlite3.OperationalError: database is locked", "Another connection is writing. Close connections, use `with`, or add `timeout=`."]],
  pr: [["Create a table `books(title, year)`, insert three books, and print titles published after 1950 using a `?` placeholder.", "import sqlite3\n# your code here\n", "`SELECT title FROM books WHERE year > ?` with `(1950,)`.", "import sqlite3\ncon = sqlite3.connect(':memory:')\ncon.execute('CREATE TABLE books(title TEXT, year INTEGER)')\ncon.executemany('INSERT INTO books VALUES (?,?)', [('Dune',1965),('Emma',1815),('Neuromancer',1984)])\nprint([r[0] for r in con.execute('SELECT title FROM books WHERE year > ?', (1950,))])"]],
  quiz: [["Why use `?` placeholders?", ["Faster typing", "Prevents SQL injection", "Required by SQLite", "Makes tables"], 1, "Values are sent separately from the SQL, so they can never become code."], ["`with conn:` will…", ["Close the connection", "Commit/rollback automatically", "Delete data", "Open a file"], 1, "It manages the transaction, not the connection lifetime."]],
});

L({
  id: "collections", mod: "stdlib", t: "collections", pip: "built in — no install",
  tag: "Smarter containers: Counter, defaultdict, deque, namedtuple, OrderedDict.",
  why: "Lists and dicts solve most things, but some patterns (counting, grouping, queues) need boilerplate code. `collections` gives specialised containers that make those jobs one line and less error-prone.",
  plain: "- **Counter**: counts things for you ('how many times does each word appear?').\n- **defaultdict**: a dict that creates a missing entry automatically (great for grouping).\n- **deque**: a queue that is fast to add/remove at *both* ends.\n- **namedtuple**: a tiny record with named fields (`p.x`, `p.y`) instead of index numbers.",
  docs: "'Dict subclass for counting hashable objects' — **hashable** means the thing can be used as a dict key (strings, numbers, tuples are; lists are not). `defaultdict(factory)` calls the **default factory** (e.g. `list`, `int`) when a key is missing. `deque(maxlen=n)` is a **bounded** queue that drops the oldest item. 'O(1)' in the docs means 'takes constant time regardless of size'.",
  terms: [["hashable", "Can be a dict key / set member. Immutable things usually are."], ["default factory", "A callable that builds the missing value (`list`, `int`, `set`)."], ["FIFO / LIFO", "First-in-first-out (queue) / last-in-first-out (stack)."], ["O(1) / O(n)", "Constant time / time grows with size."], ["maxlen", "Maximum size of a deque; old items fall off."], ["most_common(n)", "The n biggest counts."]],
  fns: [
    ["Counter(iterable).most_common(n)", "Count occurrences and rank them.", "Counting is 30% of data work.", "Top words, top error codes, top products."],
    ["defaultdict(list)[key].append(x)", "Group items without 'if key not in' checks.", "Cleaner grouping code.", "Group orders by customer, files by extension."],
    ["deque(maxlen=n) / .append / .popleft()", "A fast queue / a sliding window.", "`list.pop(0)` is slow; deque is fast.", "Last-N events, BFS in graph algorithms, job queues."],
    ["namedtuple('Point', 'x y')", "A lightweight record type.", "Readable and immutable.", "Returning several values from a function."],
    ["ChainMap(a, b)", "Look up through several dicts in order.", "Layered config.", "Defaults < config file < environment."],
  ],
  ind: ["Text analytics, log analysis and recommendation systems start with Counter.", "Interview classics (sliding window, BFS) use `deque`."],
  ex: [
    ["Counter", r`from collections import Counter

text = "the cat and the hat and the bat"
c = Counter(text.split())
print(c)
print(c.most_common(2))
print(c["the"], c["dog"])        # missing = 0, no error
c.update(["dog", "dog"])
print(c["dog"])`, "A Counter is a dict whose missing keys return 0."],
    ["defaultdict for grouping", r`from collections import defaultdict

orders = [("Asha", 120), ("Ravi", 80), ("Asha", 45), ("Mia", 200), ("Ravi", 10)]
by_customer = defaultdict(list)
for who, amount in orders:
    by_customer[who].append(amount)

print(dict(by_customer))
print({k: sum(v) for k, v in by_customer.items()})`, "No `if who not in ...: ... = []` needed: the first access creates the empty list."],
    ["deque: queue and sliding window", r`from collections import deque

q = deque(["a", "b", "c"])
q.append("d"); print(q.popleft(), list(q))

last3 = deque(maxlen=3)
for n in range(1, 8):
    last3.append(n)
    print(list(last3), "avg", sum(last3) / len(last3))`, "`maxlen=3` keeps only the newest 3 values: a moving average."],
    ["namedtuple", r`from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p, p.x, p[1], (p.x**2 + p.y**2) ** 0.5)
x, y = p                                  # still unpacks like a tuple
print(p._replace(x=10), p._asdict())`, "Named access (`p.x`) beats magic index numbers (`p[0]`)."],
  ],
  err: [["TypeError: unhashable type: 'list'", "You used a list as a dict key / Counter item. Convert to a tuple."], ["KeyError on a normal dict where defaultdict would work", "Switch to `defaultdict` or use `.get()`."], ["IndexError: pop from an empty deque", "Check `if q:` before `popleft()`."]],
  pr: [["Count the letters in 'mississippi' and print the two most common.", "from collections import Counter\n# your code here\n", "`Counter('mississippi').most_common(2)`", "from collections import Counter\nprint(Counter('mississippi').most_common(2))"]],
  quiz: [["Best tool to group values by key?", ["Counter", "defaultdict(list)", "namedtuple", "deque"], 1, "The factory `list` makes empty lists automatically."], ["Why `deque` over `list` for queues?", ["Prettier", "Fast pops from the left", "Uses less code", "Sorts items"], 1, "`list.pop(0)` shifts every item; `deque.popleft()` doesn't."]],
});

L({
  id: "itertools", mod: "stdlib", t: "itertools & functools", pip: "built in — no install",
  tag: "Iterator building blocks and function tools: chain, groupby, combinations, partial, lru_cache.",
  why: "Looping patterns repeat: combine lists, make pairs, group sorted data, cache an expensive function. These modules provide ready, fast, memory-friendly versions, written in C. Knowing them turns ten-line loops into one-liners and is a mark of fluent Python.",
  plain: "`itertools` makes *iterators*: lazy streams that produce values one at a time (so they can even be infinite). `functools` has tools that take functions and return improved functions: remember results (`lru_cache`), pre-fill arguments (`partial`), fold a list into one value (`reduce`).",
  docs: "'Make an iterator that returns…' means a **lazy** object — values are computed when you ask. You must wrap it with `list()` to see everything. `groupby` requires **input sorted by the key**. A **decorator** (`@lru_cache`) is a function that wraps another function; **memoization** means caching results by arguments. `reduce(f, seq, initial)` applies a two-argument function cumulatively.",
  terms: [["lazy / iterator", "Produces items on demand; may be used up after one pass."], ["infinite iterator", "e.g. `count()`, `cycle()` never end; combine with `islice`."], ["decorator", "`@name` above a def: wraps/modifies the function."], ["memoization / cache", "Remember results so repeated calls are instant."], ["partial application", "Fix some arguments of a function in advance."], ["Cartesian product", "Every combination of one item from each list."], ["hashable arguments", "`lru_cache` needs arguments usable as dict keys."]],
  fns: [
    ["chain(a, b, c) / chain.from_iterable(lists)", "Walk several iterables as one.", "Avoid building a big combined list.", "Merging files line by line."],
    ["islice(it, n) / count() / cycle()", "Take the first n; endless counter; endless repeat.", "Slice any iterator.", "Pagination, round-robin assignment."],
    ["groupby(sorted_items, key=...)", "Consecutive groups sharing a key.", "Group-then-summarise in pure Python.", "Group log lines by hour."],
    ["combinations / permutations / product", "All pairs / orderings / cross products.", "Systematic search without nested loops.", "Test-case generation, scheduling, puzzles."],
    ["accumulate(nums)", "Running totals.", "Cumulative sums in one line.", "Running balance."],
    ["functools.lru_cache(maxsize=None)", "Cache a function's results.", "Turn exponential recursion into instant answers.", "Expensive lookups, Fibonacci/DP."],
    ["functools.partial(f, x=…)", "Pre-fill arguments.", "Make specialised versions of general functions.", "Callbacks and `map`."],
    ["functools.reduce(f, seq)", "Fold a sequence to one value.", "Aggregations.", "Combining many DataFrames, products of numbers."],
  ],
  ind: ["Data pipelines stream big files with iterators instead of loading everything into memory.", "`lru_cache` is the simplest performance win in backend code for pure functions."],
  ex: [
    ["chain, islice, count", r`from itertools import chain, islice, count, cycle

print(list(chain([1, 2], (3, 4), "ab")))
print(list(islice(count(10, 5), 4)))         # endless counter, take 4
print(list(islice(cycle("RGB"), 7)))`, "`count()` is infinite, `islice` takes a finite slice, so it terminates."],
    ["groupby (sort first!)", r`from itertools import groupby

rows = [("Pune", 10), ("Delhi", 5), ("Pune", 7), ("Delhi", 1), ("Goa", 3)]
rows.sort(key=lambda r: r[0])                      # REQUIRED
for city, grp in groupby(rows, key=lambda r: r[0]):
    print(city, sum(v for _, v in grp))`, "`groupby` only groups *neighbours*, so sort by the same key first."],
    ["combinations & product", r`from itertools import combinations, permutations, product

team = ["Asha", "Ravi", "Mia"]
print(list(combinations(team, 2)))        # pairs, order ignored
print(len(list(permutations(team))))      # 6 orderings
print(list(product("AB", [1, 2])))        # all combos`, "Use these instead of nested for-loops when you want 'every pair' or 'every combination'."],
    ["lru_cache makes recursion fast", r`from functools import lru_cache, partial
import time

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

t = time.perf_counter(); print(fib(200)); print("took", round(time.perf_counter() - t, 5), "s")
print(fib.cache_info())

power_of_two = partial(pow, 2)
print([power_of_two(n) for n in range(6)])`, "Without the cache, `fib(200)` would take longer than the age of the universe."],
  ],
  err: [["Iterator seems empty the second time", "Iterators are one-shot. Convert to a list, or re-create it."], ["groupby gives repeated groups", "You didn't sort by the key first."], ["TypeError: unhashable type: 'list' (lru_cache)", "Arguments must be hashable: pass tuples, not lists."]],
  pr: [["Using `accumulate`, print the running totals of [5, 3, 8, 1].", "from itertools import accumulate\n# your code here\n", "`list(accumulate([...]))`", "from itertools import accumulate\nprint(list(accumulate([5, 3, 8, 1])))"]],
  quiz: [["`groupby` requires the data to be…", ["Unique", "Sorted by the key", "A dict", "A tuple"], 1, "It groups only adjacent equal keys."], ["What does `lru_cache` do?", ["Sorts", "Remembers return values for repeated arguments", "Opens files", "Loops forever"], 1, "Memoization: same input → cached output."]],
});

L({
  id: "mathstats", mod: "stdlib", t: "math & statistics", pip: "built in — no install",
  tag: "Reliable numeric functions and descriptive statistics without installing anything.",
  why: "Python's `+ - * /` stop at basics. `math` supplies precise functions (square roots, logs, trig, rounding rules); `statistics` supplies mean, median, standard deviation. They are enough for many scripts and exams, and tell you what libraries like NumPy are generalising.",
  plain: "- `math`: `sqrt`, `floor`, `ceil`, `log`, `sin`, `pi`, `isclose`, `gcd`…\n- `statistics`: `mean`, `median`, `mode`, `stdev`, `quantiles`.\n- Floating-point numbers are *approximations*: `0.1 + 0.2` is not exactly `0.3`. Use `math.isclose` or `decimal` for money.",
  docs: "`statistics.stdev` is the **sample** standard deviation; `pstdev` is the **population** one. `mean` is exact for fractions/decimals; `fmean` is the fast float version. `math.isclose(a, b, rel_tol=…)` compares floats. 'Domain error' = the input is outside what the function accepts (e.g. `sqrt(-1)`). NaN means 'not a number'; inf means infinity.",
  terms: [["float precision", "Decimal fractions can't be stored exactly in binary."], ["sample vs population", "Data from part of a group vs the whole group (divides by n-1 vs n)."], ["median", "The middle value: robust to outliers."], ["mode", "The most frequent value."], ["NaN / inf", "'Not a number' / infinity."], ["rel_tol / abs_tol", "Relative / absolute tolerance for closeness."], ["Decimal", "Exact decimal arithmetic (module `decimal`), for money."]],
  fns: [
    ["math.sqrt / pow / log / exp", "Roots, powers, logarithms.", "Basic science and finance formulas.", "Compound interest, growth rates."],
    ["math.floor / ceil / trunc", "Round down / up / toward zero.", "Predictable rounding for pages, boxes, batches.", "'How many pages for 105 items at 10 per page?' → ceil."],
    ["math.isclose(a, b)", "Float comparison with tolerance.", "`==` on floats is a trap.", "Tests on numeric code."],
    ["statistics.mean / median / mode", "Typical values.", "First look at any data.", "Reports, sanity checks."],
    ["statistics.stdev / variance", "Spread of values.", "How noisy is the data?", "Quality control, finance risk."],
    ["statistics.correlation(x, y)", "How two series move together.", "Spot relationships.", "Marketing spend vs sales."],
  ],
  ind: ["Before reaching for pandas, many scripts just need `mean` and `median`.", "Finance code uses `Decimal`, not float, for money so cents never drift."],
  ex: [
    ["math", r`import math

print(math.sqrt(2), math.pi)
print(math.floor(7.8), math.ceil(7.2), math.trunc(-7.8))
print(math.ceil(105 / 10), "pages")
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(math.log10(1000), math.gcd(12, 18), math.comb(5, 2))`, "Famous gotcha: `0.1 + 0.2 == 0.3` is False."],
    ["statistics", r`import statistics as st

data = [12, 15, 11, 15, 200, 14]
print("mean  ", st.mean(data))
print("median", st.median(data))      # robust to the 200 outlier
print("mode  ", st.mode(data))
print("stdev ", round(st.stdev(data), 2))
print(st.quantiles(data, n=4))`, "The mean is dragged up by the outlier 200; the median is not. That's why reports often quote both."],
    ["Money needs Decimal", r`from decimal import Decimal, ROUND_HALF_UP

print(0.1 * 3)
print(Decimal("0.1") * 3)
price = Decimal("19.995")
print(price.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))`, "Build Decimals from *strings*, not floats."],
  ],
  err: [["ValueError: math domain error", "e.g. `sqrt(-1)` or `log(0)`. Check the input range."], ["statistics.StatisticsError: mean requires at least one data point", "Empty list."], ["statistics.StatisticsError: no unique mode", "In old Pythons, ties raise. Use `multimode`."], ["Result like 2.9999999999999996", "Float rounding. Use `round()` for display or `Decimal`."]],
  pr: [["Compute the mean and median of [3, 8, 8, 10, 100] and say which one better describes a 'typical' value.", "import statistics as st\n# your code here\n", "Compare the two numbers; one is pulled by the 100.", "import statistics as st\nd=[3,8,8,10,100]\nprint(st.mean(d), st.median(d))  # median is more typical"]],
  quiz: [["Which resists outliers better?", ["mean", "median", "variance", "sum"], 1, "The median ignores how extreme the extremes are."], ["How should you store money?", ["float", "Decimal", "str", "complex"], 1, "Decimal avoids binary rounding errors."]],
});

L({
  id: "pandas", mod: "data", t: "pandas", pip: "pip install pandas",
  tag: "The workhorse for tables: DataFrames, filtering, groupby, joins, pivots, time series.",
  why: "Spreadsheets break at 100,000 rows, can't be automated, and hide mistakes inside cells. Plain Python lists of dicts work but need loops for everything. pandas gives you a **DataFrame**, an in-memory table where one short line (`df.groupby('city').sales.sum()`) replaces a screenful of loops, and the same code works on 10 rows or 10 million.",
  plain: "A **DataFrame** is a table: rows and named columns. A **Series** is one column. You usually: **load** (read_csv) → **look** (head, info, describe) → **clean** (missing values, wrong types) → **select/filter** → **summarise** (groupby) → **combine** (merge) → **save** (to_csv/to_excel).\n\nThe mindset shift: don't loop over rows. Operate on **whole columns at once** ('vectorised').",
  docs: "The pandas docs say: 'Two-dimensional, size-mutable, potentially heterogeneous tabular data structure with labeled axes (rows and columns)'. Translation: a table that can grow, with different types per column, where rows and columns have *labels*. The **index** is the label for rows. `axis=0` means 'down the rows', `axis=1` means 'across the columns'. `loc` selects by **label**; `iloc` selects by integer **position**. Many methods return a **new** object and leave the original untouched; `inplace=True` is discouraged. A **boolean mask** is a column of True/False used to filter. `NaN` is a missing value; `dtype` is a column's data type.",
  terms: [["DataFrame / Series", "Table / one column of a table."], ["index", "The row labels (default 0,1,2…)."], ["dtype", "Column type: int64, float64, object (text), datetime64, category, bool."], ["axis=0 / axis=1", "Operate down rows / across columns."], ["loc / iloc", "Select by label / by integer position."], ["boolean mask", "`df[df.age > 30]`: keep rows where the condition is True."], ["NaN / NA", "Missing value. Most math skips it; `fillna`/`dropna` handle it."], ["vectorised", "Applied to the whole column at C speed, no Python loop."], ["groupby / aggregate", "Split into groups, summarise each, recombine."], ["merge / join", "SQL-style combination of two tables on a key."], ["pivot / melt", "Wide ↔ long reshaping."], ["SettingWithCopyWarning", "You modified something that might be a copy. Use `.loc[...] =` or `.copy()`."], ["method chaining", "`df.query(...).assign(...).groupby(...).sum()` in one flow."]],
  fns: [
    ["pd.read_csv(path) / read_excel / read_json / read_sql", "Load a file or query into a DataFrame.", "Start of every analysis.", "Nightly loads of exports from ERP/CRM systems."],
    ["df.head() / info() / describe() / shape / dtypes", "Peek at the data, types, missing counts, summary stats.", "Always look before you touch.", "Data quality triage on any new dataset."],
    ["df['col'] / df[['a','b']] / df.loc[mask, 'col']", "Select columns, rows, or both.", "Select exactly what you need.", "Feature selection, report columns."],
    ["df[df.col > x] / df.query('col > @x')", "Filter rows.", "Answer 'which rows match?'.", "Overdue invoices, active users."],
    ["df.assign(new=…) / df['new'] = …", "Create columns from other columns.", "Derive revenue = qty × price.", "Feature engineering."],
    ["df.isna().sum() / fillna / dropna / astype", "Find, fill, drop missing values; convert types.", "Dirty data is the norm.", "70% of a data analyst's time."],
    ["df.groupby('k').agg(total=('x','sum'))", "Split-apply-combine summaries.", "The 'pivot table' of code.", "Sales by region by month, KPIs."],
    ["pd.merge(a, b, on='key', how='left')", "Join two tables.", "Data lives in several tables.", "Orders + customers + products."],
    ["df.pivot_table(...) / melt / stack", "Reshape.", "Match the layout charts or reports need.", "Cohort tables, Excel-style cross-tabs."],
    ["pd.to_datetime / df.resample('M') / .dt.month", "Time series handling.", "Dates drive most business data.", "Monthly revenue, daily active users."],
    ["df.sort_values / drop_duplicates / rename / value_counts", "Everyday housekeeping.", "Tidy and rank.", "Top-10 lists, deduplicating customers."],
    ["df.to_csv / to_excel / to_parquet", "Save.", "Hand results to people and systems.", "Reports, data-lake files."],
  ],
  ind: ["Analysts replace manual Excel routines (copy, VLOOKUP, pivot, format) with a script that runs every morning.", "Data scientists clean and shape data with pandas before training models.", "Finance, operations, marketing: anywhere a CSV or Excel export gets summarised, pandas is the default tool."],
  ex: [
    ["Build, look, describe", r`import pandas as pd

df = pd.DataFrame({
    "city":  ["Pune", "Delhi", "Pune", "Goa", "Delhi", "Pune"],
    "item":  ["pen", "bag", "book", "pen", "pen", "bag"],
    "qty":   [10, 1, 2, 5, 5, 3],
    "price": [1.5, 40.0, 12.0, 1.5, 1.5, 40.0],
})
print(df.shape)
print(df.dtypes)
df`, "The last line (just `df`) is displayed as a table, like in Jupyter. Try `df.describe()` and `df.info()` next."],
    ["Select, filter, new columns", r`import pandas as pd
df = pd.DataFrame({"city":["Pune","Delhi","Pune","Goa","Delhi","Pune"],
                   "item":["pen","bag","book","pen","pen","bag"],
                   "qty":[10,1,2,5,5,3], "price":[1.5,40.0,12.0,1.5,1.5,40.0]})

df["revenue"] = df["qty"] * df["price"]          # vectorised: no loop
big = df[df["revenue"] > 20]                     # boolean mask
print(big[["city", "item", "revenue"]])
df.query("city == 'Pune' and qty >= 3")`, "`df['qty'] * df['price']` multiplies row by row automatically. The mask `df['revenue'] > 20` is a column of True/False."],
    ["groupby: the pivot table in code", r`import pandas as pd
df = pd.DataFrame({"city":["Pune","Delhi","Pune","Goa","Delhi","Pune"],
                   "item":["pen","bag","book","pen","pen","bag"],
                   "qty":[10,1,2,5,5,3], "price":[1.5,40.0,12.0,1.5,1.5,40.0]})
df["revenue"] = df.qty * df.price

summary = (df.groupby("city")
             .agg(orders=("item", "count"), units=("qty", "sum"), revenue=("revenue", "sum"))
             .sort_values("revenue", ascending=False))
summary`, "Read it as: split by city → for each group count items, sum qty, sum revenue → sort. Named aggregation `new=('column','function')` keeps columns readable."],
    ["merge (join) two tables", r`import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2, 3, 4], "cust_id": [10, 11, 10, 99], "amount": [50, 20, 70, 5]})
customers = pd.DataFrame({"cust_id": [10, 11, 12], "name": ["Asha", "Ravi", "Mia"]})

pd.merge(orders, customers, on="cust_id", how="left")`, "`how='left'` keeps all orders; unknown customer 99 gets NaN. Try `'inner'` (only matches) and `'outer'` (everything)."],
    ["Clean messy data", r`import pandas as pd, numpy as np

raw = pd.DataFrame({
    "name": ["  Asha ", "RAVI", None, "mia"],
    "age": ["21", "x", "30", None],
    "joined": ["2026-01-05", "2026-02-10", "bad date", "2026-03-01"],
})
clean = raw.assign(
    name=raw["name"].str.strip().str.title(),
    age=pd.to_numeric(raw["age"], errors="coerce"),
    joined=pd.to_datetime(raw["joined"], errors="coerce"),
)
print(clean.isna().sum())
clean.fillna({"name": "Unknown", "age": clean["age"].median()})`, "`errors='coerce'` turns unparseable values into NaN/NaT instead of crashing, so you can see and fix them. `.str` has string methods; `.dt` has date methods."],
    ["Time series: resample", r`import pandas as pd, numpy as np

days = pd.date_range("2026-01-01", periods=90, freq="D")
sales = pd.Series(np.arange(90) % 7 * 10 + 50, index=days, name="sales")
monthly = sales.resample("MS").sum()
monthly`, "`resample('MS')` buckets daily data into months (Month Start). Use `'W'` for weeks."],
  ],
  err: [["KeyError: 'Price'", "Column names are case- and space-sensitive. Print `df.columns`."], ["SettingWithCopyWarning", "You assigned to a slice. Use `df.loc[mask, 'col'] = value` or `.copy()` first."], ["ValueError: You are trying to merge on object and int64 columns", "Key types differ ('1' vs 1). Convert with `astype`."], ["TypeError: unsupported operand type(s) for +: 'int' and 'str'", "A numeric column is stored as text (object). Use `pd.to_numeric`."], ["ValueError: Length of values does not match length of index", "Assigning a list of the wrong length to a column."], ["FutureWarning / DeprecationWarning", "Still works today; the docs name the replacement. Read the message."], ["The truth value of a Series is ambiguous", "Use `&` / `|` with parentheses, not `and` / `or`: `df[(df.a > 1) & (df.b < 5)]`."]],
  pr: [["From the DataFrame, find the average price per item and print it sorted from highest to lowest.", "import pandas as pd\ndf = pd.DataFrame({'item':['pen','bag','pen','bag','book'],'price':[1.5,40,2.5,38,12]})\n# your code here\n", "`df.groupby('item')['price'].mean().sort_values(ascending=False)`", "import pandas as pd\ndf = pd.DataFrame({'item':['pen','bag','pen','bag','book'],'price':[1.5,40,2.5,38,12]})\nprint(df.groupby('item')['price'].mean().sort_values(ascending=False))"], ["Add a column `tier` that says 'high' when price > 10 and 'low' otherwise.", "import pandas as pd, numpy as np\ndf = pd.DataFrame({'price':[1.5,40,12,3]})\n# your code here\ndf", "`np.where(condition, 'high', 'low')`", "import pandas as pd, numpy as np\ndf = pd.DataFrame({'price':[1.5,40,12,3]})\ndf['tier'] = np.where(df['price'] > 10, 'high', 'low')\ndf"]],
  quiz: [["`df.loc` selects by…", ["Position", "Label", "Random", "Type"], 1, "`loc` = label; `iloc` = integer position."], ["Combine conditions correctly:", ["df[df.a>1 and df.b<5]", "df[(df.a>1) & (df.b<5)]", "df[df.a>1 + df.b<5]", "df[a>1, b<5]"], 1, "Use `&`/`|` with parentheses."], ["`how='left'` in merge keeps…", ["Only matches", "All rows of the left table", "All rows of the right", "Nothing"], 1, "Unmatched right-side values become NaN."]],
});

L({
  id: "numpy", mod: "data", t: "NumPy", pip: "pip install numpy",
  tag: "Fast multi-dimensional arrays and vectorised maths — the engine under pandas, SciPy and ML.",
  why: "A Python list can hold anything, which makes it flexible but slow and memory-hungry for numbers. NumPy stores numbers in one tight block and does maths on the whole block in compiled code — often 10–100× faster, with far shorter code. Almost every scientific and ML library is built on it.",
  plain: "An **ndarray** is a grid of same-type numbers. You do maths on the whole array at once: `a * 2`, `a + b`, `a.mean()`. **Broadcasting** lets arrays of different shapes combine sensibly (add a row to every row of a table). **Indexing** and **slicing** pull out pieces, including with True/False masks.",
  docs: "NumPy docs describe an array by its **shape** (a tuple like `(3, 4)` = 3 rows, 4 columns), **dtype** (element type), and **ndim** (number of axes). 'Returns a **view**' means no copy was made: changing it changes the original; 'returns a **copy**' is independent. **ufunc** (universal function) = a function that works element-by-element (`np.sqrt`, `np.add`). **Broadcasting rules** describe how shapes line up, comparing dimensions from the right. `axis` chooses the direction of an operation.",
  terms: [["ndarray", "The N-dimensional array object."], ["shape / ndim / size", "Dimensions tuple / number of axes / total elements."], ["dtype", "Element type: int64, float64, bool…"], ["axis", "Direction: for 2-D, axis=0 down columns, axis=1 across rows."], ["broadcasting", "Automatic expansion of smaller arrays to match larger ones."], ["view vs copy", "Shared memory vs independent data."], ["ufunc", "Element-wise function."], ["vectorisation", "Replacing Python loops with array operations."], ["mask", "Boolean array used for selection."], ["reshape", "Same data, new shape."], ["seed / Generator", "Reproducible random numbers: `np.random.default_rng(42)`."]],
  fns: [
    ["np.array([...]) / np.zeros / ones / arange / linspace", "Create arrays.", "Starting points for any computation.", "Grids of coordinates, test data."],
    ["a.shape / a.dtype / a.reshape(r, c)", "Inspect and reshape.", "Shape errors are the #1 NumPy bug.", "Preparing data for ML models."],
    ["a * 2, a + b, np.sqrt(a), a > 3", "Element-wise maths and comparisons.", "Replace loops.", "Unit conversion, normalising columns."],
    ["a.sum() / mean() / std() / max(axis=…)", "Aggregations.", "Summaries along rows or columns.", "Statistics on sensor readings."],
    ["a[1:3, :2] / a[a > 5]", "Slicing and masking.", "Get the subset you need.", "Cropping images, filtering outliers."],
    ["np.where(cond, x, y) / np.argmax / np.sort", "Conditional values, position of the maximum, sorting.", "Decisions on arrays.", "Labelling, ranking."],
    ["a @ b / np.dot / np.linalg.inv", "Matrix multiplication and linear algebra.", "The maths of ML and graphics.", "Regression, 3D transforms."],
    ["np.random.default_rng(seed).normal(...)", "Random numbers.", "Simulations and reproducible tests.", "Monte-Carlo, bootstrap, A/B simulations."],
  ],
  ind: ["Image processing (a picture is a 3-D array of pixels), audio, physics simulations, finance models.", "pandas, scikit-learn, TensorFlow and PyTorch all exchange data as NumPy arrays."],
  ex: [
    ["Arrays and vectorised maths", r`import numpy as np

a = np.array([1, 2, 3, 4, 5])
print(a * 10, a ** 2, a.mean(), a.std())
print(a > 2, a[a > 2])

m = np.arange(12).reshape(3, 4)
print(m)
print(m.shape, m.sum(), m.sum(axis=0), m.sum(axis=1))`, "`axis=0` collapses down the rows (one result per column); `axis=1` collapses across (one result per row)."],
    ["Speed: loop vs vectorised", r`import numpy as np, time

n = 1_000_000
lst = list(range(n)); arr = np.arange(n)

t = time.perf_counter(); s1 = sum(x * x for x in lst); t1 = time.perf_counter() - t
t = time.perf_counter(); s2 = int((arr * arr).sum());   t2 = time.perf_counter() - t
print(s1 == s2, f"python {t1:.3f}s  numpy {t2:.4f}s  -> about {t1 / max(t2,1e-9):.0f}x faster")`, "Same answer, far less time. That is the whole reason NumPy exists."],
    ["Broadcasting", r`import numpy as np

prices = np.array([[10, 20, 30],
                   [40, 50, 60]])          # 2 products x 3 months
discount = np.array([0.9, 0.8, 0.7])       # one factor per month
print(prices * discount)                   # applied to every row

col = np.array([[1], [2]])                 # shape (2,1)
row = np.array([10, 20, 30])               # shape (3,)
print(col + row)                           # grid 2x3`, "Shapes are compared from the right; a dimension of 1 stretches to fit."],
    ["Views vs copies (a classic surprise)", r`import numpy as np
a = np.arange(6)
v = a[1:4]          # a VIEW
v[0] = 99
print(a)            # a changed too!

c = a[1:4].copy()   # independent
c[0] = -1
print(a, c)`, "Slices are views. Call `.copy()` when you want independent data."],
    ["Random and statistics", r`import numpy as np
rng = np.random.default_rng(42)
heights = rng.normal(loc=170, scale=8, size=1000)
print(heights.mean().round(1), heights.std().round(1))
print(np.percentile(heights, [5, 50, 95]).round(1))
print((heights > 185).mean())      # fraction taller than 185`, "A `seed` makes 'random' reproducible, important for tests and research."],
  ],
  err: [["ValueError: operands could not be broadcast together with shapes (2,3) (2,)", "Shapes don't line up. Print `.shape` of both; reshape one (e.g. `b[:, None]`)."], ["ValueError: cannot reshape array of size 10 into shape (3,4)", "Total elements must match: 3×4=12 ≠ 10."], ["IndexError: too many indices for array", "You indexed more dimensions than the array has."], ["Unexpected changes in the original array", "You modified a view. Use `.copy()`."], ["RuntimeWarning: invalid value encountered / divide by zero", "NaN or inf appeared. Check for zeros before dividing."]],
  pr: [["Create numbers 1..10, keep the even ones, square them, and print the sum.", "import numpy as np\n# your code here\n", "`a[a % 2 == 0]` gives evens.", "import numpy as np\na = np.arange(1, 11)\nprint((a[a % 2 == 0] ** 2).sum())"]],
  quiz: [["`a.sum(axis=0)` on a 3×4 array gives an array of length…", ["3", "4", "12", "1"], 1, "axis=0 collapses the rows: one result per column (4)."], ["A slice `a[1:4]` is a…", ["Copy", "View", "List", "Tuple"], 1, "Slices share memory with the original."]],
});

L({
  id: "polars", mod: "data", t: "Polars", pip: "pip install polars", browser: false,
  tag: "A Rust-powered DataFrame library for speed, big data and lazy query plans.",
  why: "pandas is single-threaded and loads everything into memory eagerly. When data grows to millions or billions of rows, or you want automatic parallelism and query optimisation, Polars is built for that. It is the modern alternative you'll meet on larger data teams.",
  plain: "Polars looks like pandas but is stricter and faster. You describe *expressions* (`pl.col('price') * pl.col('qty')`), and Polars runs them in parallel. In **lazy mode** you build a plan with `scan_csv(...)...collect()`, and Polars reorders and prunes it before running — reading only the columns and rows it needs.",
  docs: "Polars docs speak in **expressions** (`pl.Expr`): composable descriptions of a computation inside **contexts** like `select`, `with_columns`, `filter`, `group_by().agg()`. A **LazyFrame** holds a **query plan**; `.collect()` executes it. **Streaming** processes data in chunks bigger than RAM. There is **no index**: row labels don't exist. Columns are strictly typed and **Arrow**-based.",
  terms: [["expression", "A recipe for computing a column, e.g. `pl.col('a') + 1`."], ["context", "Where expressions run: select, with_columns, filter, group_by."], ["LazyFrame / DataFrame", "Plan only / actual data."], ["collect()", "Execute a lazy plan."], ["scan_csv / scan_parquet", "Lazy readers: don't load until collect."], ["predicate / projection pushdown", "Filter early / read only needed columns: automatic optimisations."], ["streaming", "Process in chunks to fit in memory."], ["no index", "Polars has no row index; use columns."]],
  fns: [
    ["pl.read_csv / pl.scan_csv", "Load eagerly / lazily.", "`scan` lets the optimiser read less.", "Reading very large CSV/Parquet files."],
    ["df.select(...) / with_columns(...)", "Pick or create columns with expressions.", "Everything is an expression.", "Feature building."],
    ["df.filter(pl.col('x') > 5)", "Keep rows.", "Readable, parallel.", "Slicing big datasets."],
    ["df.group_by('k').agg(pl.col('v').sum())", "Grouped summaries.", "Same idea as pandas groupby, faster.", "Hourly aggregates on event logs."],
    ["df.join(other, on='k', how='left')", "Joins.", "Combine tables quickly.", "Fact + dimension tables."],
    ["lazy().…collect()", "Build then run a plan.", "Automatic optimisation.", "ETL pipelines."],
  ],
  ind: ["ETL jobs on tens of GB of logs on one machine.", "Teams migrating slow pandas pipelines for 5–50× speedups."],
  ex: [
    ["Expressions (study mode)", r`import polars as pl

df = pl.DataFrame({
    "city": ["Pune", "Delhi", "Pune", "Goa"],
    "qty": [10, 1, 2, 5],
    "price": [1.5, 40.0, 12.0, 1.5],
})
out = (df.with_columns((pl.col("qty") * pl.col("price")).alias("revenue"))
         .filter(pl.col("revenue") > 5)
         .group_by("city")
         .agg(pl.col("revenue").sum().alias("total"))
         .sort("total", descending=True))
print(out)`, "Compare with pandas: instead of `df['qty'] * df['price']` you write an expression inside `with_columns`. If your Pyodide build includes Polars this will run here; otherwise run it on your computer."],
    ["Lazy mode (study mode)", r`import polars as pl

lazy = (pl.scan_csv("big_events.csv")
          .filter(pl.col("status") == "ok")
          .group_by("user_id")
          .agg(pl.len().alias("events"))
          .sort("events", descending=True)
          .limit(10))
print(lazy.explain())    # shows the optimised plan
result = lazy.collect()  # only now does it read the file`, "Nothing is read until `collect()`; Polars reads only `status` and `user_id` columns because the plan shows nothing else is needed."],
  ],
  err: [["ColumnNotFoundError: price", "Name mismatch: check `df.columns`."], ["SchemaError / ComputeError: could not parse", "A column has mixed types; set `infer_schema_length` or `schema_overrides`."], ["AttributeError: 'DataFrame' object has no attribute 'groupby'", "It's `group_by` (underscore) in current Polars."], ["pandas habit: df['a'] = ...", "Polars is immutable: use `df = df.with_columns(...)`."]],
  pr: [["Write (on paper or your computer) a Polars chain that keeps rows where `age >= 18` and counts them per `country`.", "# df.filter(...).group_by(...).agg(...)\n", "`pl.len()` counts rows in a group.", "# df.filter(pl.col('age') >= 18).group_by('country').agg(pl.len().alias('adults'))"]],
  quiz: [["What does `.collect()` do?", ["Deletes data", "Runs a lazy query plan", "Saves a file", "Sorts"], 1, "Lazy frames only describe work until collected."], ["Polars has a row index like pandas?", ["Yes", "No"], 1, "No index: use ordinary columns."]],
});

L({
  id: "duckdb", mod: "data", t: "DuckDB", pip: "pip install duckdb", browser: false,
  tag: "A fast in-process analytical SQL engine that queries DataFrames, Parquet and CSV files directly.",
  why: "Analysts know SQL, but standing up a database server just to query a CSV is overkill. DuckDB is 'SQLite for analytics': a library, no server, columnar and very fast on large aggregations, and it can query files and pandas DataFrames in place.",
  plain: "You write ordinary SQL: `SELECT city, SUM(price) FROM 'sales.csv' GROUP BY city` — and DuckDB reads the file directly, without importing it first. It can also treat a pandas DataFrame as a table, so you can mix SQL and Python freely.",
  docs: "DuckDB is described as an **in-process OLAP** database. **In-process**: runs inside your Python program. **OLAP**: Online Analytical Processing — scanning many rows to aggregate, as opposed to **OLTP** (many small row updates, like SQLite/Postgres). **Columnar** storage reads only the columns a query needs. **Replacement scan**: DuckDB finds a DataFrame variable by name in your Python scope and queries it as a table.",
  terms: [["in-process", "Runs inside your program; no server."], ["OLAP vs OLTP", "Analytics on many rows vs many small transactions."], ["columnar", "Data stored by column: fast aggregates."], ["Parquet", "A compressed columnar file format."], ["replacement scan", "Querying a DataFrame variable by name."], ["relation", "DuckDB's lazy query object."], ["httpfs / extensions", "Add-ons to read from the web or S3."]],
  fns: [
    ["duckdb.sql('SELECT … FROM \\'file.parquet\\'')", "Run SQL straight on files.", "No import step.", "Quick exploration of large data files."],
    ["duckdb.sql('SELECT * FROM df')", "Query a pandas/Polars DataFrame.", "SQL and Python together.", "Analysts with SQL skills using pandas data."],
    [".df() / .pl() / .fetchall()", "Return the result as pandas, Polars, or Python lists.", "Hand results to the next tool.", "Pipeline stages."],
    ["duckdb.connect('file.duckdb')", "Persist a database in a file.", "Reusable analytics store.", "Local data marts."],
    ["COPY (SELECT …) TO 'out.parquet'", "Write results to Parquet/CSV.", "Efficient storage.", "Data-lake preparation."],
  ],
  ind: ["Data teams use DuckDB to prototype warehouse queries on their laptop.", "BI and notebooks use it as a fast local engine."],
  ex: [
    ["SQL over a DataFrame (study mode)", r`import duckdb, pandas as pd

sales = pd.DataFrame({"city": ["Pune", "Delhi", "Pune", "Goa"], "amount": [100, 40, 60, 25]})
print(duckdb.sql("""
    SELECT city, SUM(amount) AS total, COUNT(*) AS n
    FROM sales
    GROUP BY city
    ORDER BY total DESC
""").df())`, "The SQL refers to the Python variable `sales` directly. Compare the SQL you learned in the sqlite3 lesson: same ideas, built for analytics."],
    ["SQL over files (study mode)", r`import duckdb

q = """
SELECT category, AVG(price) AS avg_price
FROM read_csv_auto('products.csv')
WHERE price > 0
GROUP BY category
HAVING COUNT(*) > 10
"""
print(duckdb.sql(q).fetchall())
duckdb.sql("COPY (SELECT * FROM read_csv_auto('products.csv')) TO 'products.parquet' (FORMAT PARQUET)")`, "`read_csv_auto` guesses the schema. Converting CSV → Parquet is a very common first step."],
  ],
  err: [["CatalogException: Table with name x does not exist", "DuckDB couldn't find a variable/table of that name in scope."], ["IOException: No files found that match the pattern", "Wrong path or working directory."], ["ConversionException: Could not convert string 'abc' to INT", "Dirty data; cast with `TRY_CAST(col AS INT)`."]],
  pr: [["Write a DuckDB SQL query (on paper) that gives the top 3 cities by total `amount` from the `sales` table.", "-- SELECT ... FROM sales GROUP BY ... ORDER BY ... LIMIT 3\n", "Order by the sum, descending, then `LIMIT 3`.", "SELECT city, SUM(amount) AS total FROM sales GROUP BY city ORDER BY total DESC LIMIT 3"]],
  quiz: [["DuckDB is optimised for…", ["Many tiny updates", "Analytical queries over many rows", "Web serving", "Image editing"], 1, "It's an OLAP engine."], ["Does it need a server?", ["Yes", "No, it's in-process"], 1, "It runs inside your Python process."]],
});

L({
  id: "pyarrow", mod: "data", t: "PyArrow & Parquet", pip: "pip install pyarrow", browser: "partial",
  tag: "Columnar in-memory format and fast file I/O for large tables (Parquet, Feather).",
  why: "CSV is text: big, slow, and it forgets types. **Parquet** stores columns compressed with their types, so files are 5–10× smaller and load much faster. **Arrow** is the shared in-memory layout many tools (pandas, Polars, DuckDB, Spark) use, so they can hand data to each other without copying.",
  plain: "A **Table** (pyarrow's DataFrame) is made of typed columns. You can create one from a dict or pandas, write it to Parquet, and read back only some columns. For most people the common use is `df.to_parquet('x.parquet')` / `pd.read_parquet(...)`, which uses PyArrow behind the scenes.",
  docs: "'Apache Arrow defines a language-independent columnar memory format'. **Schema**: the names and types of the columns. **RecordBatch**: a chunk of rows. **Zero-copy**: sharing memory between tools without duplicating data. **Dataset**: a directory of many Parquet files treated as one table, with **partitioning** (folders like `year=2026/`). **Predicate pushdown**: reading only matching row groups.",
  terms: [["schema", "Column names + types."], ["Table / RecordBatch", "A whole table / a chunk of one."], ["zero-copy", "Share memory with no duplication."], ["Parquet", "Compressed columnar file format."], ["row group", "A block of rows in a Parquet file with statistics."], ["partitioning", "Splitting a dataset into folders by a column value."], ["dictionary encoding", "Compact storage for repeated values."]],
  fns: [
    ["pa.table({...}) / pa.Table.from_pandas(df)", "Create an Arrow table.", "Entry to the Arrow world.", "Interchange between libraries."],
    ["pq.write_table(t, 'x.parquet')", "Write Parquet.", "Small, typed, fast.", "Data lakes."],
    ["pq.read_table('x.parquet', columns=['a'])", "Read selected columns only.", "Skip the data you don't need.", "Fast dashboards."],
    ["t.to_pandas() / pl.from_arrow(t)", "Convert to other tools.", "Pick the best tool per step.", "Pipelines mixing pandas, Polars, DuckDB."],
    ["pyarrow.dataset.dataset('dir/', partitioning='hive')", "Treat many files as one table.", "Handle data larger than memory.", "Daily partitions of event logs."],
  ],
  ind: ["Modern data lakes and warehouses (Spark, BigQuery exports, Snowflake unloads) use Parquet as the default exchange format.", "Switching an export from CSV to Parquet often shrinks storage cost and speeds reports dramatically."],
  ex: [
    ["Arrow table ↔ pandas (if available)", r`import pyarrow as pa

t = pa.table({"city": ["Pune", "Delhi", "Goa"], "sales": [100, 40, 25]})
print(t.schema)
print(t.num_rows, t.column_names)
df = t.to_pandas()
print(df)
print(pa.Table.from_pandas(df).equals(t))`, "If `pyarrow` isn't in your browser Python build you'll see a 'No module' hint: read it, then run on your computer."],
    ["Parquet round-trip (study mode)", r`import pandas as pd
df = pd.DataFrame({"id": range(5), "city": list("ababc"), "amount": [1.5, 2, 3, 4, 5]})
df.to_parquet("sales.parquet")                 # uses pyarrow
print(pd.read_parquet("sales.parquet", columns=["city", "amount"]))   # only 2 columns read`, "The `columns=` argument is the superpower: unread columns never leave the disk."],
  ],
  err: [["ArrowInvalid: Could not convert 'x' with type str: tried to convert to int64", "A column mixes types. Clean it, or give an explicit schema."], ["ImportError: Unable to find a usable engine; tried using: 'pyarrow', 'fastparquet'", "Install `pyarrow`."], ["ArrowNotImplementedError", "That type/operation isn't supported by that Arrow version."]],
  pr: [["Explain in one sentence why reading `columns=['a']` from Parquet is faster than reading a CSV.", "# write your answer as a comment\n", "Think about how the data is laid out on disk.", "# Parquet stores each column separately, so unneeded columns are never read; CSV must be read row by row."]],
  quiz: [["Parquet is…", ["Row-oriented text", "Columnar compressed binary", "A database server", "A chart type"], 1, "Columns are stored and compressed separately."], ["Arrow is mainly about…", ["Plotting", "A shared in-memory columnar format", "Web scraping", "Excel"], 1, "It lets tools share data without conversion."]],
});

L({
  id: "matplotlib", mod: "viz", t: "Matplotlib", pip: "pip install matplotlib",
  tag: "The foundation of Python plotting: full control over figures, axes and exports.",
  why: "Numbers in a table hide patterns. A chart shows trend, outliers and comparison in a second. Matplotlib is the original, most flexible plotting library, and almost every other one (pandas `.plot`, seaborn) is built on it.",
  plain: "A **Figure** is the whole canvas. An **Axes** is one chart on it (with x-axis, y-axis, title). You: create `fig, ax = plt.subplots()`, draw with `ax.plot / bar / hist / scatter`, label (`set_title`, `set_xlabel`), and save (`fig.savefig('x.png')`). In this app, the picture appears under the cell.",
  docs: "The docs distinguish two styles: the **pyplot** state machine (`plt.plot(...)`, implicit current figure) and the **object-oriented** (explicit) interface (`ax.plot(...)`). The docs recommend the explicit one for anything beyond a quick plot. A **backend** is the rendering engine (interactive window vs file output like Agg). `dpi` is resolution; `figsize` is size in inches; `tight_layout()` prevents overlapping labels. **Artist** is anything drawn.",
  terms: [["Figure", "The whole picture/canvas."], ["Axes", "One plot area (not 'axis'!)."], ["Axis", "The x or y ruler of an Axes."], ["pyplot (plt)", "Convenience, stateful interface."], ["OO / explicit API", "Using `fig` and `ax` objects directly."], ["backend", "How/where it's drawn: window, notebook, PNG."], ["figsize / dpi", "Size in inches / dots per inch."], ["legend / label", "Key explaining each series."], ["subplots(nrows, ncols)", "Grid of charts."], ["colormap (cmap)", "Mapping of numbers to colours."]],
  fns: [
    ["fig, ax = plt.subplots(figsize=(8, 4))", "Create a canvas with one chart.", "Explicit objects scale to complex figures.", "The starting line of nearly every plot."],
    ["ax.plot(x, y, label='…') / ax.bar / ax.scatter / ax.hist", "Line, bars, points, histogram.", "Pick the shape that fits the question.", "Trend / comparison / relationship / distribution."],
    ["ax.set_title / set_xlabel / set_ylabel / legend()", "Explain the chart.", "A chart without labels is a puzzle.", "Every report."],
    ["fig.tight_layout() / fig.savefig('a.png', dpi=200)", "Fix spacing and export.", "Charts for slides, PDFs, emails.", "Automated report generation."],
    ["plt.subplots(2, 2)", "A grid of charts.", "Compare views side by side.", "Dashboards, exploratory data analysis."],
    ["ax.annotate / axhline / fill_between", "Notes, reference lines, shaded areas.", "Tell the story.", "Targets and thresholds on KPI charts."],
  ],
  ind: ["Automated daily/weekly reports embed Matplotlib PNGs in emails and PDFs.", "Scientists use it for publication figures; engineers for monitoring plots."],
  ex: [
    ["A first line chart", r`import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales = [120, 135, 128, 160, 172, 190]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.plot(months, sales, marker="o", label="2026")
ax.set_title("Monthly sales")
ax.set_xlabel("Month"); ax.set_ylabel("Units")
ax.grid(alpha=0.3); ax.legend()
fig.tight_layout()`, "The picture appears below the cell. First run can take a few seconds while Matplotlib loads (and saves itself for offline)."],
    ["Bars and a histogram side by side", r`import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(1)
fig, (a, b) = plt.subplots(1, 2, figsize=(9, 3.5))
a.bar(["Pune", "Delhi", "Goa"], [320, 280, 90], color=["#4c78a8", "#f58518", "#54a24b"])
a.set_title("Revenue by city")
b.hist(rng.normal(50, 10, 500), bins=20, color="#72b7b2")
b.set_title("Distribution of scores")
fig.tight_layout()`, "`subplots(1, 2)` returns two Axes. Bar = compare categories; histogram = see how values are spread."],
    ["Scatter and a trend line", r`import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 10, 60)
y = 2.5 * x + rng.normal(0, 3, 60)
slope, intercept = np.polyfit(x, y, 1)

fig, ax = plt.subplots(figsize=(6, 4))
ax.scatter(x, y, alpha=0.7, label="data")
ax.plot([0, 10], [intercept, intercept + slope * 10], color="crimson", label=f"trend: y = {slope:.2f}x + {intercept:.1f}")
ax.legend(); ax.set_title("Study hours vs score")`, "`np.polyfit(x, y, 1)` fits a straight line; we then draw it as a second series."],
  ],
  err: [["Nothing shows up / blank figure", "In scripts call `plt.show()` or `fig.savefig(...)`. In this app, just create the figure."], ["UserWarning: Matplotlib is currently using agg, a non-GUI backend", "Normal here: no pop-up windows; use `savefig`."], ["Overlapping labels / cut-off text", "Call `fig.tight_layout()` or `savefig(..., bbox_inches='tight')`."], ["ValueError: x and y must have same first dimension", "Your x and y lists have different lengths."], ["Plots draw on top of each other", "Create a new figure (`plt.figure()` / `plt.subplots()`) for each chart."]],
  pr: [["Plot y = x² for x from -5 to 5 with a title and axis labels.", "import matplotlib.pyplot as plt\nimport numpy as np\n# your code here\n", "`x = np.linspace(-5, 5, 100)`; `ax.plot(x, x**2)`.", "import matplotlib.pyplot as plt\nimport numpy as np\nx = np.linspace(-5, 5, 100)\nfig, ax = plt.subplots()\nax.plot(x, x**2)\nax.set_title('y = x squared'); ax.set_xlabel('x'); ax.set_ylabel('y')"]],
  quiz: [["In Matplotlib, 'Axes' means…", ["The x/y ruler", "One chart area", "The window", "A colour"], 1, "Axes = the plot area; Axis = a ruler on it."], ["Best chart to compare categories?", ["Bar", "Histogram", "Scatter", "Heatmap"], 0, "Bars compare discrete groups."]],
});

L({
  id: "seaborn", mod: "viz", t: "Seaborn", pip: "pip install seaborn",
  tag: "High-level statistical charts — distributions, box/violin plots, heatmaps, pair plots — built on Matplotlib.",
  why: "Making a nice grouped box plot in Matplotlib takes dozens of lines. Seaborn does it in one, with good-looking defaults, and understands pandas DataFrames: you name columns instead of passing arrays.",
  plain: "You give seaborn a DataFrame (`data=df`) and name the columns for `x`, `y` and `hue` (colour by group). It handles the grouping, summarising and legends. Because it draws with Matplotlib, you can still customise via the returned `ax`.",
  docs: "Seaborn docs sort functions into **figure-level** (`relplot`, `displot`, `catplot`: create their own Figure and can facet into a grid with `col=`/`row=`) and **axes-level** (`scatterplot`, `histplot`, `boxplot`: draw onto an existing Axes). **Long-form (tidy) data**: one row per observation, one column per variable — seaborn's preferred shape. `hue` adds colour grouping; **estimator** and **errorbar** control summaries.",
  terms: [["hue", "Colour by a categorical column."], ["figure-level vs axes-level", "Makes its own figure & grids / draws on your Axes."], ["tidy / long-form data", "One row per observation."], ["facet / col= row=", "Small multiples: one chart per group."], ["estimator", "How a group is summarised (mean by default)."], ["errorbar", "Uncertainty band (confidence interval)."], ["KDE", "Smoothed distribution curve."], ["set_theme", "Global style."]],
  fns: [
    ["sns.histplot / kdeplot / displot", "Distributions.", "Shape of the data.", "Exploring a feature before modelling."],
    ["sns.boxplot / violinplot / stripplot", "Compare distributions across groups.", "Spot outliers and spread.", "Salaries by department, latency by server."],
    ["sns.scatterplot / lineplot / regplot", "Relationships and trends.", "Add colour/size with `hue`/`size`.", "Marketing spend vs sales."],
    ["sns.heatmap(df.corr(), annot=True)", "Colour grid of numbers.", "Correlation matrices at a glance.", "Feature selection."],
    ["sns.pairplot(df, hue='g')", "All pairs of variables.", "Fast overview of a dataset.", "Initial EDA."],
    ["sns.set_theme(style='whitegrid')", "Global styling.", "Consistent look.", "Reports."],
  ],
  ind: ["EDA (exploratory data analysis) in every data science project.", "A/B-test reports comparing distributions between groups."],
  ex: [
    ["Distribution + groups", r`import seaborn as sns, pandas as pd, numpy as np
import matplotlib.pyplot as plt

sns.set_theme(style="whitegrid")
rng = np.random.default_rng(3)
df = pd.DataFrame({
    "dept": np.repeat(["Sales", "Tech", "Ops"], 80),
    "salary": np.concatenate([rng.normal(50, 8, 80), rng.normal(75, 12, 80), rng.normal(45, 6, 80)]),
})
fig, (a, b) = plt.subplots(1, 2, figsize=(10, 3.8))
sns.histplot(data=df, x="salary", hue="dept", bins=25, ax=a)
sns.boxplot(data=df, x="dept", y="salary", ax=b)
fig.tight_layout()`, "Name the columns; seaborn does the grouping. `ax=` places each chart on a specific Axes (axes-level functions)."],
    ["Correlation heatmap", r`import seaborn as sns, pandas as pd, numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
hours = rng.uniform(0, 10, 100)
df = pd.DataFrame({"hours": hours,
                   "score": hours * 8 + rng.normal(0, 8, 100),
                   "sleep": 9 - hours * 0.3 + rng.normal(0, 1, 100),
                   "noise": rng.normal(0, 1, 100)})
fig, ax = plt.subplots(figsize=(5, 4))
sns.heatmap(df.corr(), annot=True, fmt=".2f", cmap="coolwarm", vmin=-1, vmax=1, ax=ax)`, "+1 = move together, −1 = opposite, 0 = unrelated. 'noise' should be near 0 with everything."],
  ],
  err: [["ValueError: Could not interpret value 'x' for parameter 'hue'", "The column name doesn't exist in `data`. Check `df.columns`."], ["FutureWarning ...", "Seaborn evolves; the message usually names the new parameter."], ["Plot is empty", "Mixed dtypes (numbers as text). Convert with `pd.to_numeric`."]],
  pr: [["Using the `df` from the first example, draw a violin plot of salary by dept.", "import seaborn as sns, pandas as pd, numpy as np\nrng = np.random.default_rng(3)\ndf = pd.DataFrame({'dept': np.repeat(['A','B'], 50), 'salary': rng.normal(60, 10, 100)})\n# your code here\n", "`sns.violinplot(data=df, x='dept', y='salary')`", "import seaborn as sns, pandas as pd, numpy as np\nrng = np.random.default_rng(3)\ndf = pd.DataFrame({'dept': np.repeat(['A','B'], 50), 'salary': rng.normal(60, 10, 100)})\nsns.violinplot(data=df, x='dept', y='salary')"]],
  quiz: [["`hue='dept'` does what?", ["Changes the title", "Colours by the dept column", "Sorts", "Saves"], 1, "hue = colour grouping variable."], ["Seaborn is built on…", ["Plotly", "Matplotlib", "Altair", "Excel"], 1, "It draws via Matplotlib."]],
});

L({
  id: "plotly", mod: "viz", t: "Plotly", pip: "pip install plotly", browser: false,
  tag: "Interactive charts: hover, zoom, filter — ready for the web.",
  why: "A PNG can't be explored. Stakeholders want to hover to see exact values, zoom into a spike, toggle series. Plotly produces interactive charts that live in notebooks, HTML files and dashboards.",
  plain: "**Plotly Express** (`px`) makes a chart in one line from a DataFrame: `px.scatter(df, x='a', y='b', color='g')`. You get a **Figure** object you can tweak (`update_layout`) and save as a self-contained `.html` file anyone can open in a browser.",
  docs: "Docs describe a **figure** as a tree of **traces** (data layers: scatter, bar…) plus a **layout** (axes, title, legend). `plotly.express` = high-level, `plotly.graph_objects` (`go`) = low-level full control. `fig.update_traces(...)` and `fig.update_layout(...)` modify them. `fig.write_html('x.html')` exports. **Renderer** controls where `fig.show()` displays.",
  terms: [["trace", "One data series layer in a figure."], ["layout", "Everything that's not data: titles, axes, legend."], ["px vs go", "Express (simple) vs graph_objects (detailed)."], ["hover_data", "Extra info shown on hover."], ["facet_col", "Small-multiples by a column."], ["renderer", "Where figures display: browser, notebook, image."], ["write_html", "Save an interactive standalone page."]],
  fns: [
    ["px.line / bar / scatter / histogram / box / treemap", "One-line interactive charts from DataFrames.", "Fast, good defaults.", "Exploratory work, dashboards."],
    ["fig.update_layout(title=…, template=…)", "Style/arrange.", "Branding.", "Report themes."],
    ["fig.write_html('chart.html')", "Export interactive file.", "Share by email, no server.", "Weekly KPI report attachments."],
    ["fig.write_image('c.png')", "Static export (needs kaleido).", "For slides/PDF.", "Automated decks."],
    ["go.Figure(data=[go.Scatter(...), go.Bar(...)])", "Combine trace types.", "Full control.", "Price + volume combo charts."],
  ],
  ind: ["Product analytics tools and financial dashboards use Plotly.", "Dash (see the apps lesson) is the Plotly team's web-app framework."],
  ex: [
    ["Plotly Express (study mode)", r`import plotly.express as px, pandas as pd

df = pd.DataFrame({
    "month": ["Jan", "Feb", "Mar", "Jan", "Feb", "Mar"],
    "city": ["Pune"] * 3 + ["Delhi"] * 3,
    "sales": [120, 135, 128, 90, 110, 140],
})
fig = px.line(df, x="month", y="sales", color="city", markers=True, title="Sales by city")
fig.update_layout(template="plotly_white")
fig.write_html("sales.html")      # open this file in any browser
# fig.show()                       # opens in a notebook/browser`, "Interactive output can't be shown inside this static page. Run on your computer and open `sales.html`: hover and zoom."],
  ],
  err: [["ValueError: Value of 'x' is not the name of a column in 'data_frame'", "Spelling of the column name."], ["ValueError: Image export using the 'kaleido' engine requires the kaleido package", "`pip install kaleido` for PNG/PDF export."], ["Figure doesn't appear in a script", "Use `fig.show()` or `write_html`."]],
  pr: [["Write the one-line `px.bar` call that shows total `sales` per `city` from a DataFrame `df`.", "# fig = px.bar(...)\n", "You may need `df.groupby('city', as_index=False).sales.sum()` first.", "# fig = px.bar(df.groupby('city', as_index=False)['sales'].sum(), x='city', y='sales')"]],
  quiz: [["What does Plotly give you that Matplotlib PNGs don't?", ["Colours", "Interactivity (hover/zoom)", "Speed", "Smaller files"], 1, "Interactive HTML charts."], ["`px` stands for…", ["Pixel", "Plotly Express", "Python X", "Plot Extra"], 1, "The high-level API."]],
});

L({
  id: "altair", mod: "viz", t: "Altair", pip: "pip install altair", browser: "partial",
  tag: "Declarative charts: describe what the data means, not how to draw it (built on Vega-Lite).",
  why: "Imperative libraries make you manage loops, groups, colours and legends by hand. Altair is *declarative*: you say 'x is month, y is average sales, colour by city' and it works out the rest. It produces a JSON chart specification that renders in browsers.",
  plain: "Pattern: `alt.Chart(df).mark_bar().encode(x='city', y='sum(sales)', color='item')`. **mark** = the shape (bar, line, point). **encode** = map columns to visual channels (x, y, colour, size). Add `.interactive()` for pan/zoom, `.properties(title=…)`.",
  docs: "Altair's docs use the grammar-of-graphics vocabulary: **data**, **mark**, **encoding channels**, **transformations** (aggregate, filter, bin), **selections** (interactive brushing), and **layering/concatenation** (`+`, `|`, `&`). **Data types** are given by shorthand: `:Q` quantitative, `:N` nominal, `:O` ordinal, `:T` temporal. The chart's `to_dict()` is the **Vega-Lite specification**.",
  terms: [["mark", "Geometry: mark_point, mark_bar, mark_line…"], ["encoding / channel", "Link a column to x, y, color, size, tooltip."], ["Q / N / O / T", "Quantitative, nominal, ordinal, temporal types."], ["aggregate", "`sum(col)`, `mean(col)` computed in the spec."], ["selection", "Interactive brush/click linked across charts."], ["layer `+`, hconcat `|`, vconcat `&`", "Combine charts."], ["Vega-Lite spec", "The JSON description a browser renders."]],
  fns: [
    ["alt.Chart(df).mark_bar().encode(x='a:N', y='sum(b):Q')", "Core pattern.", "Declare, don't loop.", "Quick grouped bars."],
    [".encode(color=…, tooltip=[…])", "Add colour and hover info.", "More dimensions without more code.", "Explorations."],
    [".interactive() / alt.selection_interval()", "Zoom, pan, linked brushing.", "Explore without writing JS.", "Dashboards."],
    ["chart1 | chart2 / chart1 + chart2", "Side-by-side / layered.", "Compose views.", "Actual vs target lines."],
    ["chart.save('c.html') / chart.to_dict()", "Export / inspect the spec.", "Share or test.", "Reports."],
  ],
  ind: ["Data journalism and analytics notebooks (Jupyter, Streamlit) use it for concise, consistent charts.", "Because output is JSON, specs can be stored, diffed and tested."],
  ex: [
    ["Build the spec (runs if Altair is available)", r`import altair as alt, pandas as pd

df = pd.DataFrame({"city": ["Pune", "Delhi", "Pune", "Goa"], "item": ["pen", "bag", "bag", "pen"], "sales": [10, 40, 25, 5]})
chart = (alt.Chart(df).mark_bar()
         .encode(x="city:N", y="sum(sales):Q", color="item:N", tooltip=["city", "item", "sales"])
         .properties(title="Sales", width=300, height=200))
spec = chart.to_dict()
print(spec["mark"], list(spec["encoding"]))
print(spec["encoding"]["y"])`, "We print the JSON spec because a browser renders it from that description. On a computer use `chart.save('sales.html')` or just show `chart` in a notebook."],
  ],
  err: [["altair.utils.schemapi.SchemaValidationError", "A channel/type is invalid. The message lists allowed values."], ["MaxRowsError: The number of rows in your dataset is greater than the maximum", "Altair embeds data in the chart; aggregate first or `alt.data_transformers.enable('vegafusion')`."], ["Chart is blank", "Wrong type letter (`:N` for numbers etc.)."]],
  pr: [["Write the `encode(...)` call for a line chart of `price` over `date` coloured by `ticker`.", "# alt.Chart(df).mark_line().encode(...)\n", "Use `x='date:T'`.", "# alt.Chart(df).mark_line().encode(x='date:T', y='price:Q', color='ticker:N')"]],
  quiz: [["`:T` means…", ["Text", "Temporal (date/time)", "Table", "Total"], 1, "Altair type shorthand."], ["Declarative means…", ["You write loops", "You describe what, not how", "You use JavaScript", "No data"], 1, "Mappings from data to visuals."]],
});

L({
  id: "apps", mod: "viz", t: "Streamlit, Gradio & Dash", pip: "pip install streamlit gradio dash", browser: false,
  tag: "Turn Python scripts and models into shareable web apps and dashboards without learning web development.",
  why: "Your analysis lives on your laptop. Colleagues want to click, filter and see results — without installing Python. These frameworks turn a Python script into a web page with sliders, dropdowns and charts in a few lines.",
  plain: "- **Streamlit**: the script runs top-to-bottom every time someone changes a widget. Easiest, best for data apps.\n- **Gradio**: wrap a function and get a UI instantly; the standard for demoing machine-learning models.\n- **Dash**: more structure and control (layout + callbacks), from the Plotly team; best for production dashboards.\n\nAll of them need a running **server**, so they can't run inside this offline page; you run them on your computer (`streamlit run app.py`) and open the link.",
  docs: "Streamlit calls its model the **rerun**: any interaction re-executes the script; **session state** (`st.session_state`) remembers values between reruns and `@st.cache_data` caches expensive loads. Gradio uses **Interface** (function → UI) and **Blocks** (custom layout). Dash uses **layout** (component tree) and **callbacks** (`@app.callback(Output, Input)`) — a reactive graph. 'Deploy' = host the app so others can open a URL.",
  terms: [["widget", "UI control: slider, selectbox, button."], ["rerun", "Streamlit re-executes the script on each interaction."], ["session state", "Memory across reruns for one user."], ["cache_data", "Remember function results across reruns."], ["callback", "Function triggered by a UI change (Dash)."], ["Interface / Blocks", "Simple vs custom layouts in Gradio."], ["deploy", "Host the app on a server for others."]],
  fns: [
    ["st.title / st.write / st.dataframe / st.pyplot", "Show content.", "No HTML needed.", "Internal dashboards."],
    ["st.slider / st.selectbox / st.file_uploader", "Inputs.", "Let users drive the analysis.", "What-if tools."],
    ["@st.cache_data", "Cache loaded data.", "Avoid re-reading on every click.", "Large CSV dashboards."],
    ["gr.Interface(fn, inputs, outputs).launch()", "Instant UI for a function/model.", "Demo a model in 5 lines.", "ML prototypes."],
    ["Dash: app.layout + @callback", "Reactive dashboards.", "Fine control and scale.", "Company KPI dashboards."],
  ],
  ind: ["Analysts replace one-off Excel files with a Streamlit app the team uses daily.", "ML teams share model demos via Gradio / Hugging Face Spaces."],
  ex: [
    ["Streamlit app (save as app.py)", r`import streamlit as st
import pandas as pd
import numpy as np

st.title("Sales explorer")
n = st.slider("How many days?", 7, 90, 30)
rng = np.random.default_rng(0)
df = pd.DataFrame({"day": range(n), "sales": rng.integers(50, 150, n)})

st.line_chart(df, x="day", y="sales")
st.metric("Average", round(df.sales.mean(), 1))
if st.checkbox("Show table"):
    st.dataframe(df)

# run with:  streamlit run app.py`, "Move the slider and the whole script reruns with a new `n`. That's the Streamlit mental model."],
    ["Gradio (save as demo.py)", r`import gradio as gr

def shout(text, times):
    return (text.upper() + "! ") * int(times)

demo = gr.Interface(fn=shout,
                    inputs=[gr.Textbox(label="Say"), gr.Slider(1, 5, step=1, label="Times")],
                    outputs="text")
demo.launch()`, "A function plus a list of inputs/outputs = a web UI."],
    ["Dash (save as dash_app.py)", r`from dash import Dash, dcc, html, Input, Output
import plotly.express as px

app = Dash(__name__)
app.layout = html.Div([
    dcc.Slider(1, 10, 1, value=3, id="power"),
    dcc.Graph(id="graph"),
])

@app.callback(Output("graph", "figure"), Input("power", "value"))
def update(p):
    xs = list(range(-5, 6))
    return px.line(x=xs, y=[x ** p for x in xs])

if __name__ == "__main__":
    app.run(debug=True)`, "A callback links an Input (slider value) to an Output (graph figure): reactive programming."],
  ],
  err: [["streamlit: command not found", "Install in the active environment, or run `python -m streamlit run app.py`."], ["StreamlitAPIException ... widget key duplicate", "Give each widget a unique `key=`."], ["App reruns and loses values", "Store them in `st.session_state`."], ["Address already in use", "Another app uses that port: pass `--server.port 8502`."]],
  pr: [["Sketch (on paper) the 3 widgets for an app letting a user pick a city, a year range and upload a CSV. Write the three Streamlit calls.", "# st.selectbox(...)\n# st.slider(...)\n# st.file_uploader(...)\n", "Look at the key tools list above.", "# city = st.selectbox('City', ['Pune','Delhi'])\n# yrs = st.slider('Years', 2015, 2026, (2020, 2026))\n# f = st.file_uploader('CSV', type='csv')"]],
  quiz: [["Streamlit re-executes your script…", ["Never", "On each user interaction", "Once per day", "Only on deploy"], 1, "The rerun model."], ["Best for quick ML demos?", ["Dash", "Gradio", "Excel", "Selenium"], 1, "Gradio is built for model demos."]],
});

L({
  id: "openpyxl", mod: "office", t: "openpyxl", pip: "pip install openpyxl",
  tag: "Read, create and style .xlsx workbooks: sheets, cells, formulas, number formats.",
  why: "The business world runs on Excel. pandas can dump a table into a sheet, but when you need *specific* cells, formulas, colours, column widths or several formatted sheets, you need a library that understands the workbook itself. openpyxl is the standard way to read and edit existing `.xlsx` files.",
  plain: "A **Workbook** is the file. It contains **Worksheets**. A worksheet contains **cells** addressed like `'B3'` or `(row, column)`. You write values or formulas (`'=SUM(B2:B10)'`), apply styles (bold, fill, number format), and save. Reading: `load_workbook(path)`; add `data_only=True` to get *calculated* values instead of formula text.",
  docs: "'A Python library to read/write Excel 2010 xlsx/xlsm files'. Terms: **workbook**, **worksheet**, **cell**, **coordinate**, **named style**, **number_format**. **Formulas are strings** starting with `=`; openpyxl stores them but does **not calculate** them — Excel (or LibreOffice) computes when the file is opened. With `data_only=True` you read the last *cached* result, which is `None` if the file was never opened in Excel. **read_only** and **write_only** modes stream very large files.",
  terms: [["Workbook / Worksheet", "File / one tab."], ["cell coordinate", "'A1' style address; or `ws.cell(row=1, column=1)`."], ["formula", "Text starting with `=`, calculated by Excel, not by openpyxl."], ["data_only=True", "Read cached values rather than formulas."], ["number_format", "Display style: '0.00', '#,##0', '0%', 'dd-mm-yyyy'."], ["Font / PatternFill / Alignment", "Style objects."], ["read_only / write_only", "Streaming modes for big files."], ["max_row / max_column", "Used range size."]],
  fns: [
    ["wb = Workbook(); ws = wb.active; ws.title = 'Report'", "New workbook and first sheet.", "Start of generated reports.", "Automated month-end packs."],
    ["ws['B2'] = 10 / ws.cell(row, col, value) / ws.append([...])", "Write cells or whole rows.", "`append` is the fast way to add rows.", "Writing a table row by row."],
    ["ws['B12'] = '=SUM(B2:B11)'", "Write a formula.", "Keeps the sheet 'live' for users.", "Totals that update when users edit."],
    ["cell.font = Font(bold=True) / PatternFill / number_format", "Style.", "Professional look.", "Header rows, currency columns."],
    ["ws.column_dimensions['A'].width = 20 / ws.freeze_panes = 'A2'", "Column widths, freeze header.", "Readability.", "Reports opened by managers."],
    ["load_workbook(path, data_only=True)", "Open an existing file.", "Read values from Excel files sent by others.", "Consolidating departmental sheets."],
    ["ws.iter_rows(min_row=2, values_only=True)", "Loop over rows as tuples.", "Efficient reading.", "Importing sheets into a database."],
    ["wb.save(path)", "Write to disk.", "Final step.", "Deliver the report."],
  ],
  ind: ["Finance teams generate month-end packs: one sheet per region with formulas, formats and frozen headers.", "Operations read Excel templates from clients, validate rows, and write an 'errors' sheet."],
  ex: [
    ["Create, format, save (in memory)", r`from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
import io

wb = Workbook()
ws = wb.active
ws.title = "Sales"
ws.append(["Item", "Qty", "Price", "Total"])
for i, (name, qty, price) in enumerate([("Pen", 10, 1.5), ("Book", 2, 12), ("Bag", 1, 40)], start=2):
    ws.append([name, qty, price, f"=B{i}*C{i}"])
ws["A6"], ws["D6"] = "TOTAL", "=SUM(D2:D4)"

for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="305496")
    c.alignment = Alignment(horizontal="center")
for r in range(2, 7):
    ws.cell(r, 3).number_format = '#,##0.00'; ws.cell(r, 4).number_format = '#,##0.00'
ws.column_dimensions["A"].width = 14; ws.freeze_panes = "A2"

buf = io.BytesIO(); wb.save(buf)      # on a computer: wb.save("report.xlsx")
print(len(buf.getvalue()), "bytes in the file")`, "Formulas are stored as text and calculated when Excel opens the file."],
    ["Read it back", r`from openpyxl import Workbook, load_workbook
import io

wb = Workbook(); ws = wb.active
ws.append(["name", "score"]); ws.append(["Asha", 91]); ws.append(["Ravi", 78]); ws["C2"] = "=B2*2"
buf = io.BytesIO(); wb.save(buf); buf.seek(0)

wb2 = load_workbook(buf)                  # formulas visible
ws2 = wb2.active
print(ws2["C2"].value, "| rows:", ws2.max_row, "cols:", ws2.max_column)
for name, score, *_ in ws2.iter_rows(min_row=2, values_only=True):
    print(name, score)

buf.seek(0)
print("calculated value:", load_workbook(buf, data_only=True).active["C2"].value)`, "`data_only=True` returns `None` here because no Excel ever calculated the formula; a file saved by Excel would hold the number."],
    ["pandas ↔ Excel", r`import pandas as pd, io

df = pd.DataFrame({"city": ["Pune", "Delhi"], "sales": [100, 40]})
buf = io.BytesIO()
with pd.ExcelWriter(buf, engine="openpyxl") as xw:
    df.to_excel(xw, sheet_name="Summary", index=False)
    df.assign(sales=df.sales * 2).to_excel(xw, sheet_name="Forecast", index=False)
buf.seek(0)
print(pd.read_excel(buf, sheet_name=None))`, "pandas uses openpyxl behind the scenes. `sheet_name=None` reads all sheets into a dict."],
  ],
  err: [["InvalidFileException: openpyxl does not support .xls", "Old `.xls` format. Convert to .xlsx or use `xlrd`/pandas."], ["PermissionError when saving", "The file is open in Excel. Close it."], ["Formula cells read as None with data_only=True", "File was never calculated by Excel. Open and save it in Excel once."], ["KeyError: 'Worksheet X does not exist'", "Check `wb.sheetnames`."]],
  pr: [["Create a workbook with a header row and 3 data rows, bold the header, and print the sheet name and max_row.", "from openpyxl import Workbook\nfrom openpyxl.styles import Font\n# your code here\n", "`ws.append([...])` and `cell.font = Font(bold=True)`.", "from openpyxl import Workbook\nfrom openpyxl.styles import Font\nwb = Workbook(); ws = wb.active; ws.title = 'Data'\nws.append(['a','b'])\nfor r in [(1,2),(3,4),(5,6)]: ws.append(r)\nfor c in ws[1]: c.font = Font(bold=True)\nprint(ws.title, ws.max_row)"]],
  quiz: [["Does openpyxl calculate formulas?", ["Yes", "No, Excel does when opening", "Only SUM", "Only in read mode"], 1, "It only stores formula text."], ["`ws.append(list)` does…", ["Adds a column", "Adds a row after the last used row", "Deletes", "Sorts"], 1, "Appends one row."]],
});

L({
  id: "xlsxwriter", mod: "office", t: "XlsxWriter", pip: "pip install xlsxwriter",
  tag: "Create rich Excel reports with charts, conditional formatting and tables (write-only).",
  why: "openpyxl is a general reader/writer. XlsxWriter is specialised for *producing beautiful new workbooks*: native Excel charts, conditional formatting, data bars, tables, sparklines, and it's fast and memory-efficient. If you only need to create reports, it's often the better tool.",
  plain: "`workbook = xlsxwriter.Workbook(...)` → `worksheet = workbook.add_worksheet()` → `worksheet.write(...)` → `workbook.add_chart(...)` → `workbook.close()`. It **cannot read or modify** existing files. Formats are objects you create once (`add_format`) and reuse.",
  docs: "Docs use A1 notation (`'B3'`) or zero-indexed `(row, col)`. The workbook **must be closed** (`close()`) to write the file. A **format** object holds style properties. Charts are created with `add_chart({'type': 'column'})`, fed by `add_series({'values': '=Sheet1!$B$2:$B$5'})` — references are Excel-style strings. **constant_memory** mode streams rows for huge output. Options go in dictionaries, e.g. `{'in_memory': True}`.",
  terms: [["format", "A reusable style object."], ["A1 vs (row, col)", "Excel address vs zero-indexed numbers."], ["close()", "Required; writes the file."], ["add_chart / add_series", "Native Excel chart and its data."], ["conditional_format", "Colour rules driven by values."], ["add_table", "An Excel table with filters and banding."], ["in_memory / constant_memory", "Write modes (RAM vs streaming)."], ["write-only", "Can't read/modify existing xlsx."]],
  fns: [
    ["workbook.add_format({'bold': True, 'num_format': '#,##0'})", "Create a style.", "Define once, reuse.", "Corporate look in all reports."],
    ["worksheet.write(row, col, value, fmt) / write_row / write_column", "Put data in.", "Bulk writes.", "Dump a table."],
    ["worksheet.write_formula('D2', '=B2*C2')", "Formulas.", "Live totals.", "Models."],
    ["workbook.add_chart({'type': 'line'}) + chart.add_series({...}) + worksheet.insert_chart('F2', chart)", "Native charts.", "Charts users can edit in Excel.", "Dashboard sheets."],
    ["worksheet.conditional_format('B2:B20', {'type': '3_color_scale'})", "Heatmaps/traffic lights.", "Instant insight.", "Variance reports."],
    ["worksheet.add_table('A1:D10', {...})", "Excel table with filter buttons.", "Sortable, filterable out of the box.", "Data tabs for analysts."],
  ],
  ind: ["Automated board reports and KPI workbooks with native charts.", "Exports from internal systems where users expect Excel features (filters, colour scales)."],
  ex: [
    ["A formatted sheet with a chart (in memory)", r`import xlsxwriter, io

buf = io.BytesIO()
wb = xlsxwriter.Workbook(buf, {"in_memory": True})
ws = wb.add_worksheet("Sales")
hdr = wb.add_format({"bold": True, "bg_color": "#305496", "font_color": "white", "border": 1})
money = wb.add_format({"num_format": "#,##0.00"})

ws.write_row("A1", ["Month", "Revenue"], hdr)
data = [("Jan", 1200), ("Feb", 1350), ("Mar", 1280), ("Apr", 1600)]
for i, (m, v) in enumerate(data, start=1):
    ws.write(i, 0, m); ws.write(i, 1, v, money)
ws.write_formula("B6", "=SUM(B2:B5)", money)
ws.set_column("A:B", 14)
ws.conditional_format("B2:B5", {"type": "data_bar"})

chart = wb.add_chart({"type": "column"})
chart.add_series({"name": "Revenue", "categories": "=Sales!$A$2:$A$5", "values": "=Sales!$B$2:$B$5"})
chart.set_title({"name": "Monthly revenue"})
ws.insert_chart("D2", chart)
wb.close()                                  # required!
print(len(buf.getvalue()), "bytes written")`, "Forgetting `wb.close()` produces an empty or corrupt file: the #1 XlsxWriter mistake."],
    ["Verify by reading with openpyxl", r`import xlsxwriter, io
from openpyxl import load_workbook

buf = io.BytesIO()
wb = xlsxwriter.Workbook(buf, {"in_memory": True})
ws = wb.add_worksheet("T")
ws.add_table("A1:C4", {"data": [["Asha", 91, 1], ["Ravi", 78, 2], ["Mia", 85, 3]],
                       "columns": [{"header": "Name"}, {"header": "Score"}, {"header": "Rank"}]})
wb.close()
buf.seek(0)
ws2 = load_workbook(buf).active
print([[c.value for c in row] for row in ws2.iter_rows()])`, "XlsxWriter writes; openpyxl reads. They complement each other."],
  ],
  err: [["Empty/corrupt file", "You forgot `workbook.close()`."], ["xlsxwriter.exceptions.FileCreateError: Permission denied", "File open in Excel, or no write permission."], ["TypeError: argument must be dict / Warning: Row or column index is out of range", "Check options are dicts and indexes are within Excel limits."], ["DuplicateWorksheetName", "Two sheets with the same name."]],
  pr: [["Create an in-memory workbook with one sheet, write three numbers in A1:A3 and the formula =SUM(A1:A3) in A4, then close it.", "import xlsxwriter, io\nbuf = io.BytesIO()\nwb = xlsxwriter.Workbook(buf, {'in_memory': True})\n# your code here\n", "`ws.write_column('A1', [..])` and `write_formula`.", "import xlsxwriter, io\nbuf = io.BytesIO()\nwb = xlsxwriter.Workbook(buf, {'in_memory': True})\nws = wb.add_worksheet()\nws.write_column('A1', [10, 20, 30])\nws.write_formula('A4', '=SUM(A1:A3)')\nwb.close()\nprint(len(buf.getvalue()) > 0)"]],
  quiz: [["Can XlsxWriter edit an existing file?", ["Yes", "No, it only creates new files", "Only csv", "Only charts"], 1, "Use openpyxl to modify."], ["What must you call at the end?", ["workbook.save()", "workbook.close()", "workbook.end()", "nothing"], 1, "`close()` writes the file."]],
});

L({
  id: "pdf", mod: "office", t: "PDF tools: pypdf, pdfplumber, PyMuPDF", pip: "pip install pypdf pdfplumber pymupdf", browser: "partial",
  tag: "Extract text and tables from PDFs; merge, split and rotate pages.",
  why: "PDFs are the world's contract, invoice and report format, but they were designed for printing, not for reading by programs. There are two jobs: **manipulate** pages (merge, split, rotate — `pypdf`) and **extract** content (text and tables — `pdfplumber`, `PyMuPDF`).",
  plain: "- **pypdf**: pure Python. Page-level operations and basic text extraction.\n- **pdfplumber**: excellent at **tables** and text positions (coordinates).\n- **PyMuPDF (`fitz`)**: very fast, extracts text and images, renders pages to pictures.\n\nScanned PDFs are just pictures of text: you'd need **OCR** (e.g. Tesseract) first.",
  docs: "A **PdfReader** exposes `pages`, each a **PageObject** with `extract_text()`. A **PdfWriter** collects pages and writes. **Page boxes** (mediabox/cropbox) define page size. `pdfplumber`'s `page.extract_table()` uses lines and whitespace to find the grid; `page.chars/words` give coordinates. PyMuPDF uses `fitz.open(path)`, `page.get_text('text'|'blocks'|'dict')`, and `page.get_pixmap()` for rendering. **Encrypted** PDFs need `reader.decrypt(password)`.",
  terms: [["PageObject", "One page in pypdf."], ["extract_text()", "Pull text out of a page (text-based PDFs only)."], ["PdfWriter / merger", "Build a new PDF from pages."], ["OCR", "Optical character recognition: turn images of text into text."], ["bbox / coordinates", "Position of words/lines on the page."], ["mediabox / cropbox", "Page dimensions / visible area."], ["metadata", "Title, author, dates."], ["pixmap", "Rendered page image (PyMuPDF)."]],
  fns: [
    ["PdfReader(path).pages[i].extract_text()", "Text of a page.", "Searchable contents.", "Invoice and contract processing."],
    ["PdfWriter().add_page(p) / write(file)", "Build or merge PDFs.", "Combine sections, drop pages.", "Compiling monthly statements."],
    ["writer.add_blank_page(w, h) / page.rotate(90)", "Blank pages and rotation.", "Fix scans.", "Prepare packets."],
    ["pdfplumber.open(p).pages[0].extract_table()", "Tables as lists of rows.", "Tables are the real prize in PDFs.", "Financial statements into pandas."],
    ["fitz.open(p)[0].get_text() / get_pixmap(dpi=150)", "Fast text + page images.", "Thumbnails and fast bulk extraction.", "Document search indexes."],
  ],
  ind: ["Accounts payable automation extracts invoice numbers and totals from supplier PDFs.", "Legal teams merge exhibits and stamp page numbers; analysts pull tables from annual reports into pandas."],
  ex: [
    ["Make, merge and inspect PDFs (pypdf)", r`from pypdf import PdfReader, PdfWriter
import io

def blank_pdf(pages, w=300, h=200):
    wr = PdfWriter()
    for _ in range(pages):
        wr.add_blank_page(width=w, height=h)
    b = io.BytesIO(); wr.write(b); b.seek(0); return b

a, b = PdfReader(blank_pdf(2)), PdfReader(blank_pdf(3))
merged = PdfWriter()
for page in list(a.pages) + list(b.pages):
    merged.add_page(page)
merged.pages[0].rotate(90)
merged.add_metadata({"/Title": "Combined", "/Author": "Asha"})
out = io.BytesIO(); merged.write(out); out.seek(0)

r = PdfReader(out)
print(len(r.pages), "pages;", r.metadata.title, "|", r.pages[0].mediabox)`, "On a computer replace the in-memory buffers with file paths: `PdfReader('a.pdf')`, `merged.write('out.pdf')`."],
    ["Extract text and tables (study mode)", r`import pdfplumber

with pdfplumber.open("invoice.pdf") as pdf:
    page = pdf.pages[0]
    print(page.extract_text())
    table = page.extract_table()          # list of rows; first row = header
    if table:
        import pandas as pd
        df = pd.DataFrame(table[1:], columns=table[0])
        print(df)`, "`extract_table()` returns lists you can drop straight into pandas. Needs a real PDF file."],
    ["Render a page to an image (study mode)", r`import fitz   # PyMuPDF

doc = fitz.open("report.pdf")
print(doc.page_count, doc.metadata["title"])
pix = doc[0].get_pixmap(dpi=150)
pix.save("page1.png")
text = "\n".join(page.get_text() for page in doc)
print(len(text), "characters")`, "Empty text usually means a scanned PDF: use OCR."],
  ],
  err: [["extract_text() returns '' or None", "Scanned image PDF: needs OCR (pytesseract/OCRmyPDF)."], ["pypdf.errors.PdfReadError: EOF marker not found", "Corrupt or truncated file."], ["FileNotDecryptedError", "Password-protected: call `reader.decrypt('password')`."], ["Garbled text / missing spaces", "Fonts are embedded oddly. Try another library (PyMuPDF often does best)."]],
  pr: [["Create a PDF with 4 blank pages in memory and print the number of pages after removing... (hint: build a new writer with only pages 0 and 2).", "from pypdf import PdfReader, PdfWriter\nimport io\n# your code here\n", "Loop `for i in (0, 2): w.add_page(r.pages[i])`.", "from pypdf import PdfReader, PdfWriter\nimport io\nw = PdfWriter()\nfor _ in range(4): w.add_blank_page(200, 200)\nb = io.BytesIO(); w.write(b); b.seek(0)\nr = PdfReader(b)\nw2 = PdfWriter()\nfor i in (0, 2): w2.add_page(r.pages[i])\nprint(len(w2.pages))"]],
  quiz: [["Best tool for tables in PDFs?", ["pypdf", "pdfplumber", "zipfile", "re"], 1, "pdfplumber specialises in tables."], ["`extract_text()` returns nothing. Why?", ["Python bug", "The PDF is a scanned image", "Wrong page", "Too long"], 1, "Images of text need OCR."]],
});

L({
  id: "docx", mod: "office", t: "python-docx & python-pptx", pip: "pip install python-docx python-pptx", browser: "partial",
  tag: "Generate or update Word documents and PowerPoint decks from data.",
  why: "Reports, contracts and presentations are still produced by hand: copy numbers into a template, again and again. With these libraries a script fills the template and writes hundreds of customised files in seconds — the same quality, zero retyping.",
  plain: "- **python-docx**: a `Document` has **paragraphs** (text blocks with **runs** for styling), **tables**, headings and pictures. You can open a template and replace placeholders.\n- **python-pptx**: a `Presentation` has **slides** built from **layouts** with **shapes/placeholders** (title, text boxes, charts, tables, pictures).\n\nImport names differ from install names: `import docx`, `from pptx import Presentation`.",
  docs: "python-docx's model: **Document → paragraphs → runs**; a *run* is a stretch of text with uniform formatting, so a paragraph with bold and normal text has several runs. **Styles** (`'Heading 1'`, `'List Bullet'`) come from the template. python-pptx: **Presentation → slide layouts → slides → shapes**; a **placeholder** is a pre-defined slot in a layout; positions use **EMU** units (914400 per inch) so you use `Inches()`/`Pt()` helpers. Both operate on files, they never need Word/PowerPoint installed.",
  terms: [["paragraph / run", "A block of text / a piece with one format."], ["style", "Named formatting like 'Heading 1'."], ["template", "An existing .docx/.pptx used as the base."], ["layout / placeholder", "Slide design / reserved slot."], ["shape", "Anything on a slide: text box, picture, table."], ["EMU / Inches / Pt", "Units for sizes."], ["core_properties", "Title, author metadata."], ["mail merge", "Fill a template with data for many recipients."]],
  fns: [
    ["Document() / Document('template.docx')", "New or existing doc.", "Templates keep corporate styling.", "Contracts, offer letters."],
    ["doc.add_heading / add_paragraph / add_table / add_picture", "Add content.", "Structure documents.", "Auto reports."],
    ["paragraph.add_run('bold').bold = True", "Mixed formatting.", "Highlight key words.", "Headline numbers in text."],
    ["doc.save('out.docx')", "Write file.", "Deliver.", "Email attachments."],
    ["Presentation(); prs.slides.add_slide(layout)", "Build decks.", "Decks from data.", "Weekly metrics deck."],
    ["slide.shapes.title.text / shapes.add_table / add_picture / add_chart", "Fill slides.", "Charts and tables on slides.", "Client decks."],
  ],
  ind: ["HR generates hundreds of personalised letters from a spreadsheet.", "Consultants auto-build weekly KPI decks by inserting the latest charts."],
  ex: [
    ["Build a Word document (python-docx)", r`from docx import Document
from docx.shared import Pt
import io

doc = Document()
doc.add_heading("Monthly report", level=1)
p = doc.add_paragraph("Revenue grew ")
run = p.add_run("12%"); run.bold = True
p.add_run(" compared to last month.")

table = doc.add_table(rows=1, cols=3, style="Light Grid Accent 1")
for cell, text in zip(table.rows[0].cells, ["City", "Units", "Revenue"]):
    cell.text = text
for row in [("Pune", 120, 3200.5), ("Delhi", 80, 2100.0)]:
    cells = table.add_row().cells
    for c, v in zip(cells, row):
        c.text = str(v)
doc.add_paragraph("Prepared automatically.", style="List Bullet")

buf = io.BytesIO(); doc.save(buf)      # on a computer: doc.save("report.docx")
print(len(buf.getvalue()), "bytes;", len(doc.paragraphs), "paragraphs;", len(doc.tables), "table")`, "A run = text with one format. Bold part = its own run."],
    ["Fill a template (mail merge)", r`from docx import Document
import io

def make_template():
    d = Document()
    d.add_paragraph("Dear {name}, your balance is {amount}.")
    b = io.BytesIO(); d.save(b); b.seek(0)
    return b

for who, amt in [("Asha", "$120"), ("Ravi", "$75")]:
    d = Document(make_template())            # on a computer: Document("template.docx")
    for p in d.paragraphs:
        for run in p.runs:
            run.text = run.text.format(name=who, amount=amt)
    print(d.paragraphs[0].text)`, "Real templates replace placeholders run by run. (If Word split a placeholder across runs, retype it in one go.)"],
    ["PowerPoint deck (study mode)", r`from pptx import Presentation
from pptx.util import Inches, Pt

prs = Presentation()
s = prs.slides.add_slide(prs.slide_layouts[1])      # Title + Content
s.shapes.title.text = "Q4 Results"
body = s.placeholders[1].text_frame
body.text = "Revenue up 12%"
body.add_paragraph().text = "Churn down 2 points"

s2 = prs.slides.add_slide(prs.slide_layouts[5])     # Title only
s2.shapes.title.text = "Regions"
tbl = s2.shapes.add_table(3, 2, Inches(1), Inches(2), Inches(6), Inches(1.5)).table
for r, row in enumerate([("Region", "Sales"), ("North", "120"), ("South", "95")]):
    for c, v in enumerate(row):
        tbl.cell(r, c).text = v
prs.save("deck.pptx")`, "Layout index 1 is 'Title and Content' in the default template."],
  ],
  err: [["KeyError: \"no style with name 'Heading 1'\"", "Your template lacks that style; use the default template or add the style."], ["PackageNotFoundError", "Wrong path, or the file isn't a real .docx (e.g. an old .doc)."], ["Placeholder not replaced", "Word split it into several runs. Replace at paragraph level or retype the placeholder in one go."], ["IndexError: list index out of range (slide_layouts)", "The template has fewer layouts."]],
  pr: [["Create a document with a heading, one paragraph, and a 2×2 table; print how many tables it has.", "from docx import Document\n# your code here\n", "`doc.add_table(rows=2, cols=2)`", "from docx import Document\nd = Document()\nd.add_heading('Title', 1)\nd.add_paragraph('Hello')\nd.add_table(rows=2, cols=2)\nprint(len(d.tables))"]],
  quiz: [["A 'run' in python-docx is…", ["A script", "A piece of text with uniform formatting", "A table", "A page"], 1, "Runs let one paragraph mix bold and normal text."], ["Do you need Word installed?", ["Yes", "No"], 1, "They read/write the file format directly."]],
});

L({
  id: "email", mod: "office", t: "smtplib, email & yagmail", pip: "built in (yagmail: pip install yagmail)", browser: "partial",
  tag: "Build and send emails with attachments from your scripts.",
  why: "Reports are useless unless they reach people. Sending the daily sales summary, an alert when a job fails, or invoices with a PDF attached — all automatable. `email` *builds* messages, `smtplib` *sends* them, and `yagmail` wraps both into one friendly call.",
  plain: "An email is text with headers (To, Subject) and optional attachments. `EmailMessage` assembles it; `smtplib.SMTP_SSL(...)` logs into a mail server and delivers it. **Never** put passwords in code: use environment variables or an **app password**.\n\nA browser can't talk SMTP, so in this app we only *build* and inspect messages; sending is study-mode.",
  docs: "`email.message.EmailMessage` is the modern API: set headers like a dict (`msg['Subject'] = …`), `set_content()` for the body, `add_alternative(html, subtype='html')` for HTML, `add_attachment(bytes, maintype=…, subtype=…, filename=…)`. **MIME** is the standard for mixing text, HTML and files in one message. `smtplib.SMTP_SSL(host, 465)` or `SMTP(host, 587)` + `starttls()` gives an encrypted connection; `login()` authenticates; `send_message(msg)` delivers. **SMTP** is the sending protocol.",
  terms: [["SMTP", "Simple Mail Transfer Protocol: how mail is sent."], ["MIME", "Format for multi-part messages and attachments."], ["TLS / SSL / STARTTLS", "Encrypted connection."], ["app password", "A special password for apps (Gmail etc.)."], ["multipart/alternative", "Plain-text and HTML versions in one email."], ["Cc / Bcc", "Copy / hidden copy recipients."], ["environment variable", "Where to keep secrets instead of in code."]],
  fns: [
    ["EmailMessage(); msg['To'] = …; msg.set_content('text')", "Compose.", "Clean modern API.", "Notification emails."],
    ["msg.add_alternative('<h1>…</h1>', subtype='html')", "HTML body.", "Nice formatting; plain text stays as fallback.", "Newsletters, reports."],
    ["msg.add_attachment(data, maintype='application', subtype='pdf', filename='r.pdf')", "Attach files.", "Deliver reports.", "Invoices."],
    ["smtplib.SMTP_SSL(host, 465) / login / send_message", "Send.", "Delivery.", "Alerts from schedulers."],
    ["yagmail.SMTP(user).send(to, subject, contents, attachments)", "One-call sending.", "Less code.", "Quick scripts."],
  ],
  ind: ["Failure alerts from nightly jobs; weekly reports with Excel attached.", "At larger scale companies use email APIs (SendGrid, SES), but the MIME ideas are the same."],
  ex: [
    ["Compose a message with HTML and an attachment (runs here)", r`from email.message import EmailMessage

msg = EmailMessage()
msg["From"] = "reports@example.com"
msg["To"] = "boss@example.com, team@example.com"
msg["Subject"] = "Daily sales — 1 Dec 2026"
msg.set_content("Hi,\nSales were 12,340 today.\n")                       # plain text
msg.add_alternative("<h2>Daily sales</h2><p>Sales were <b>12,340</b> today.</p>", subtype="html")
msg.add_attachment(b"city,sales\nPune,100\n", maintype="text", subtype="csv", filename="sales.csv")

print(msg["Subject"])
print([part.get_content_type() for part in msg.walk()])
print(msg.get_body(preferencelist=("html",)).get_content()[:40])`, "`walk()` shows the MIME tree: multipart/mixed → multipart/alternative (text + html) → csv attachment."],
    ["Send it (study mode)", r`import os, smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["From"], msg["To"], msg["Subject"] = "me@gmail.com", "you@example.com", "Hello"
msg.set_content("Sent from Python")

with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
    server.login("me@gmail.com", os.environ["APP_PASSWORD"])   # never hard-code!
    server.send_message(msg)`, "Secrets come from the environment. Gmail needs an *app password*, not your normal password."],
    ["yagmail (study mode)", r`import yagmail
yag = yagmail.SMTP("me@gmail.com")             # reads password from keyring/OAuth2
yag.send(to="you@example.com", subject="Report",
         contents=["See attached.", "<b>Totals</b> inside"], attachments="report.xlsx")`, "Same job in four lines: it builds the MIME message and talks to SMTP for you."],
  ],
  err: [["smtplib.SMTPAuthenticationError: (535, Username and Password not accepted)", "Wrong credentials, or the provider needs an *app password* / OAuth."], ["socket.gaierror: Name or service not known", "Wrong host name or no internet."], ["smtplib.SMTPRecipientsRefused", "A recipient address is invalid or blocked."], ["Email lands in spam", "Missing SPF/DKIM on your sending domain; use a proper provider for bulk."]],
  pr: [["Build an EmailMessage to two recipients with a subject and a body, and print the 'To' header.", "from email.message import EmailMessage\n# your code here\n", "`msg['To'] = 'a@x.com, b@y.com'`", "from email.message import EmailMessage\nm = EmailMessage()\nm['To'] = 'a@x.com, b@y.com'\nm['Subject'] = 'Hi'\nm.set_content('Hello')\nprint(m['To'])"]],
  quiz: [["Where should the email password live?", ["In the script", "In an environment variable / secrets store", "In the subject", "In the repo"], 1, "Never commit secrets."], ["`add_alternative(html, subtype='html')` adds…", ["An attachment", "An HTML version of the body", "A CC", "A signature"], 1, "Clients choose HTML or plain text."]],
});

L({
  id: "jinja2", mod: "office", t: "Jinja2", pip: "pip install jinja2",
  tag: "Templates: write the layout once, pour in data to get HTML, text or emails.",
  why: "Building reports with string concatenation (`'<tr><td>' + name + ...`) is unreadable and breaks on special characters. A template shows the final layout with small holes `{{ name }}` where data goes. Designers can edit the template; Python only supplies the data.",
  plain: "You write text with three special markers: `{{ expression }}` prints a value, `{% statement %}` runs logic (`for`, `if`), `{# comment #}`. Then `template.render(data)` returns the finished text. **Autoescape** turns `<` into `&lt;` so user text can't break or hijack your HTML.",
  docs: "Jinja2 docs: an **environment** holds configuration (loader, autoescape); a **template** is compiled from a string or file; **context** is the data dictionary passed to `render`. **Filters** transform values with `|` (`{{ name|upper }}`, `{{ price|round(2) }}`); **tests** (`is defined`); **macros** are template functions; **inheritance** (`{% extends %}` / `{% block %}`) shares layout. `StrictUndefined` makes missing variables raise errors instead of printing blanks.",
  terms: [["context", "The data you pass in."], ["filter |", "Transforms a value in the template."], ["autoescape", "Converts HTML special characters to safe text."], ["block / extends", "Template inheritance for shared layouts."], ["macro", "Reusable template snippet (like a function)."], ["loader", "Where templates come from (folder, package, dict)."], ["StrictUndefined", "Raise on missing variables."], ["whitespace control {%- -%}", "Trim blank lines around tags."]],
  fns: [
    ["Template(text).render(**data)", "Render a string template.", "Quickest start.", "Email bodies."],
    ["Environment(loader=FileSystemLoader('templates'), autoescape=True)", "Load templates from files safely.", "Real projects use files.", "Web apps (Flask), report generators."],
    ["{% for row in rows %}…{% endfor %} / {% if cond %}", "Loops and conditions.", "Repeat table rows, show optional sections.", "Tables."],
    ["{{ value|filter }}", "Format values.", "Money, dates, defaults.", "Invoices."],
    ["{% extends 'base.html' %} / {% block content %}", "Layout reuse.", "One header/footer for all pages.", "Dashboards, static sites."],
  ],
  ind: ["Flask/Ansible/Airflow and many static-site tools use Jinja2.", "Email-and-report pipelines render an HTML template with the day's numbers, then send or convert it to PDF."],
  ex: [
    ["Loops and filters", r`from jinja2 import Template

tpl = Template("""
Hello {{ name|title }}, your orders:
{% for o in orders -%}
  {{ loop.index }}. {{ o.item|upper }}  x{{ o.qty }}  = {{ "%.2f"|format(o.qty * o.price) }}
{% endfor -%}
{% if orders|length > 1 %}Total items: {{ orders|sum(attribute='qty') }}{% endif %}
""")
print(tpl.render(name="asha", orders=[{"item": "pen", "qty": 10, "price": 1.5}, {"item": "book", "qty": 2, "price": 12}]))`, "`loop.index` counts from 1. `-%}` trims whitespace so output is tidy."],
    ["HTML report with autoescape", r`from jinja2 import Environment, DictLoader

env = Environment(loader=DictLoader({
    "base.html": "<html><h1>{% block title %}{% endblock %}</h1>{% block body %}{% endblock %}</html>",
    "report.html": """{% extends 'base.html' %}
{% block title %}Report for {{ who }}{% endblock %}
{% block body %}<table>{% for r in rows %}<tr><td>{{ r[0] }}</td><td>{{ r[1] }}</td></tr>{% endfor %}</table>{% endblock %}""",
}), autoescape=True)

html = env.get_template("report.html").render(who="<script>alert(1)</script>", rows=[("Pune", 100), ("A&B", 40)])
print(html)`, "Notice `<script>` became `&lt;script&gt;`: autoescape protects you. Inheritance: `report.html` fills the blocks of `base.html`."],
    ["Catch missing variables", r`from jinja2 import Environment, StrictUndefined

env = Environment(undefined=StrictUndefined)
t = env.from_string("Hi {{ name }}, due {{ due_date }}")
try:
    print(t.render(name="Asha"))
except Exception as e:
    print(type(e).__name__, "->", e)`, "By default a missing variable silently prints nothing; `StrictUndefined` turns that bug into an error."],
  ],
  err: [["jinja2.exceptions.TemplateNotFound: report.html", "Wrong loader folder. Check `FileSystemLoader` path."], ["UndefinedError: 'x' is undefined", "Variable not in context (strict mode) or typo."], ["TemplateSyntaxError: unexpected '}'", "Unbalanced `{{ }}` / `{% %}`."], ["HTML shows &lt;b&gt; literally", "Autoescape escaped trusted HTML. Mark it with `|safe` only if you trust it."]],
  pr: [["Render a template that prints each fruit on its own line, numbered.", "from jinja2 import Template\nfruits = ['apple', 'mango', 'fig']\n# your code here\n", "`{% for f in fruits %}{{ loop.index }}. {{ f }}\\n{% endfor %}`", "from jinja2 import Template\nfruits = ['apple', 'mango', 'fig']\nprint(Template('{% for f in fruits %}{{ loop.index }}. {{ f }}\\n{% endfor %}').render(fruits=fruits))"]],
  quiz: [["What does autoescape protect against?", ["Slow code", "HTML/script injection from data", "Missing files", "Bad math"], 1, "Special characters become harmless text."], ["`{{ x }}` vs `{% … %}`", ["Same", "Print a value vs run logic", "Comments vs code", "Loop vs list"], 1, "Double braces output; percent-braces control flow."]],
});

L({
  id: "requests", mod: "web", t: "requests & httpx", pip: "pip install requests httpx", browser: "partial",
  tag: "Talk to web services: GET data, POST forms and JSON, handle errors, timeouts and authentication.",
  why: "Most useful data lives behind web addresses: weather, prices, company systems, social platforms. These libraries let your script act like a browser/app: send an HTTP request, receive a response, parse the JSON. `requests` is the simple classic; `httpx` is similar but adds async, HTTP/2 and better timeout defaults.",
  plain: "An **HTTP request** has a *method* (GET = read, POST = create/send), a *URL*, optional *headers*, *query parameters* and a *body*. The **response** has a *status code* (200 OK, 404 not found, 500 server error), headers and a body (often JSON). In Python: `r = requests.get(url, params=..., timeout=10)`, then `r.raise_for_status()` and `r.json()`.\n\nBrowser Python can't make real arbitrary requests (security rules + offline), so the *network* parts are study-mode; building and inspecting requests works here.",
  docs: "`requests.get(url, params=None, **kwargs)` returns a **Response** with `.status_code`, `.headers`, `.text`, `.content` (bytes), `.json()`, `.ok`. **`raise_for_status()`** raises `HTTPError` for 4xx/5xx. A **Session** reuses connections and keeps cookies/headers. **Timeouts**: requests has *no default timeout* (the docs warn you to always set one); httpx defaults to 5 s. **Auth** can be `auth=(user, pass)` or a header `Authorization: Bearer <token>`. httpx adds `AsyncClient` with `async/await`, and `http2=True`.",
  terms: [["GET / POST / PUT / DELETE", "Read / create / replace / remove."], ["status code", "2xx success, 3xx redirect, 4xx your fault, 5xx server's fault."], ["header", "Metadata: `Content-Type`, `Authorization`, `User-Agent`."], ["query params", "`?q=python&page=2` part of the URL (`params=`)."], ["JSON body", "`json={...}` sends and sets headers automatically."], ["timeout", "Maximum wait in seconds. Always set it."], ["Session / Client", "Reusable connection with shared settings."], ["rate limit (429)", "Too many requests; slow down."], ["async / await", "Do many requests concurrently (httpx.AsyncClient)."], ["API key / Bearer token", "Credentials for an API."]],
  fns: [
    ["requests.get(url, params={...}, headers={...}, timeout=10)", "Fetch data.", "The core read.", "Pulling prices, weather, tickets."],
    ["requests.post(url, json={...})", "Send data.", "Create records, trigger jobs.", "Posting to Slack, creating tickets."],
    ["r.raise_for_status() / r.status_code / r.ok", "Check for failure.", "Don't process an error page as data.", "Every production call."],
    ["r.json() / r.text / r.content", "Read the body.", "Parse APIs / HTML / files.", "Everything."],
    ["requests.Session() / httpx.Client()", "Reuse connection + headers.", "Faster, shared auth.", "Many calls to one API."],
    ["httpx.AsyncClient + asyncio.gather", "Concurrent requests.", "100 calls in the time of ~1.", "Scraping/ETL with many endpoints."],
    ["tenacity / retries via HTTPAdapter", "Retry on failure.", "Networks are flaky.", "Resilient pipelines."],
  ],
  ind: ["Data pipelines pull from REST APIs (CRM, payment, marketing) every night.", "Microservices call each other over HTTP using these clients."],
  ex: [
    ["Build a request without sending it (runs here)", r`import requests

req = requests.Request(
    "GET", "https://api.example.com/v1/search",
    params={"q": "python offline", "page": 2},
    headers={"Authorization": "Bearer MY_TOKEN"},
)
prepared = req.prepare()
print(prepared.method, prepared.url)
print(prepared.headers["Authorization"])

post = requests.Request("POST", "https://api.example.com/orders", json={"item": "pen", "qty": 3}).prepare()
print(post.headers["Content-Type"], post.body)`, "`params=` builds a safe query string (spaces become `%20`/`+`). `json=` serialises the body and sets the content type. This is exactly what gets sent when you call `.get()`/`.post()`."],
    ["The professional pattern (study mode)", r`import requests

def get_json(url, **params):
    r = requests.get(url, params=params, timeout=10)
    r.raise_for_status()               # turn 4xx/5xx into exceptions
    return r.json()

try:
    data = get_json("https://api.github.com/repos/python/cpython")
    print(data["name"], data["stargazers_count"])
except requests.exceptions.Timeout:
    print("server too slow")
except requests.exceptions.HTTPError as e:
    print("bad status:", e.response.status_code)
except requests.exceptions.RequestException as e:
    print("network problem:", e)`, "Three habits: set a `timeout`, call `raise_for_status()`, catch `RequestException`."],
    ["Session and async httpx (study mode)", r`import asyncio, httpx

async def fetch_all(urls):
    async with httpx.AsyncClient(timeout=10, headers={"User-Agent": "my-app"}) as client:
        responses = await asyncio.gather(*(client.get(u) for u in urls))
    return [r.status_code for r in responses]

print(asyncio.run(fetch_all(["https://example.com"] * 5)))   # five requests at once`, "`gather` runs the requests concurrently; total time ≈ the slowest one, not the sum."],
  ],
  err: [["requests.exceptions.ConnectionError", "No internet, wrong host, or firewall."], ["requests.exceptions.Timeout", "Server too slow. Increase timeout or retry."], ["requests.exceptions.HTTPError: 401 / 403", "Missing/invalid credentials / not allowed."], ["429 Too Many Requests", "Rate limited: slow down, add sleeps/backoff, read `Retry-After`."], ["requests.exceptions.JSONDecodeError", "Response wasn't JSON (maybe an HTML error page). Print `r.text[:200]`."], ["SSLError: certificate verify failed", "Corporate proxy or old CA bundle. Fix certificates; never use `verify=False` in production."]],
  pr: [["Prepare (don't send) a GET request to https://example.com/items with params `tag=python` and `limit=5`; print the final URL.", "import requests\n# your code here\n", "`requests.Request('GET', url, params={...}).prepare().url`", "import requests\nprint(requests.Request('GET','https://example.com/items',params={'tag':'python','limit':5}).prepare().url)"]],
  quiz: [["Does `requests` have a default timeout?", ["Yes, 5s", "No: always set one", "Yes, 60s", "Only for POST"], 1, "Without `timeout=` a call can hang forever."], ["`raise_for_status()` raises for…", ["200", "4xx and 5xx", "Only 404", "Redirects"], 1, "It turns error status codes into exceptions."]],
});

L({
  id: "bs4", mod: "web", t: "BeautifulSoup & lxml", pip: "pip install beautifulsoup4 lxml",
  tag: "Parse HTML/XML to pull out titles, links, prices and tables from static pages.",
  why: "Web pages are HTML: nested tags. Hunting through them with string methods breaks the moment the layout shifts. A parser builds a tree you can search by tag, class or CSS selector: 'give me every `<a>` inside `.product`'.",
  plain: "`soup = BeautifulSoup(html, 'html.parser')` makes a tree. Search with `soup.find('h1')`, `soup.find_all('a')` or CSS selectors `soup.select('div.card > h2')`. Read text with `.get_text()` and attributes with `tag['href']`. **lxml** is a faster parser (and supports XPath).",
  docs: "BeautifulSoup docs: a parsed document is a tree of **Tag**, **NavigableString** and **BeautifulSoup** objects. **Parsers** (`html.parser` built in, `lxml`, `html5lib`) differ in speed and tolerance. `find()` returns the **first** match or `None`; `find_all()` returns a **list-like ResultSet**. `select()` takes **CSS selectors**. `.attrs` is a dict; `tag.get('href')` is safe if the attribute may be missing. lxml: `etree.HTML(text).xpath('//a/@href')` uses **XPath**. Check the site's **robots.txt** and **terms of service** before scraping.",
  terms: [["tag / attribute", "`<a href='x'>`: tag a, attribute href."], ["CSS selector", "`div.card a[href]`: same syntax as in stylesheets."], ["XPath", "Path language for XML/HTML trees."], ["parser", "html.parser / lxml / html5lib."], ["find vs find_all vs select", "First / all / CSS-selector search."], ["get_text(strip=True)", "All text inside, trimmed."], ["robots.txt", "A site's rules for crawlers."], ["static vs dynamic page", "HTML contains data / data is loaded by JavaScript later (needs a browser tool)."]],
  fns: [
    ["BeautifulSoup(html, 'lxml')", "Parse.", "Tree you can search.", "Every scraper."],
    ["soup.find('div', class_='price') / find_all('a')", "Search by tag and class.", "Targeted extraction.", "Product listings."],
    ["soup.select('ul.items > li a')", "CSS selector search.", "Concise and familiar to web people.", "Scraping complex layouts."],
    ["tag.get_text(strip=True) / tag['href'] / tag.get('src')", "Read text and attributes.", "Extract the useful part.", "Links, image URLs."],
    ["pd.read_html(html)", "All <table>s straight to DataFrames.", "Often the fastest route.", "Wikipedia/finance tables."],
    ["lxml.html.fromstring(text).xpath('//td/text()')", "XPath power and speed.", "Complex queries.", "Large documents."],
  ],
  ind: ["Price monitoring, news aggregation, research data collection.", "Cleaning HTML from emails or exports into plain text."],
  ex: [
    ["Parse a page (runs here)", r`from bs4 import BeautifulSoup

html = """
<html><body>
  <h1>Shop</h1>
  <div class="card"><h2>Pen</h2><span class="price">$1.50</span><a href="/pen">details</a></div>
  <div class="card"><h2>Book</h2><span class="price">$12.00</span><a href="/book">details</a></div>
  <div class="card sold-out"><h2>Bag</h2><span class="price">$40.00</span></div>
</body></html>"""
soup = BeautifulSoup(html, "html.parser")
print(soup.h1.get_text())
for card in soup.select("div.card"):
    name = card.h2.get_text(strip=True)
    price = float(card.select_one(".price").get_text().strip("$"))
    link = card.find("a")
    print(name, price, link["href"] if link else "(no link)", "SOLD OUT" if "sold-out" in card["class"] else "")`, "`class` is a **list** in BeautifulSoup because HTML allows several classes. Guard optional tags: `find()` returns `None`."],
    ["Tables → pandas", r`import pandas as pd, io

html = """<table><tr><th>city</th><th>pop</th></tr>
<tr><td>Pune</td><td>7.4</td></tr><tr><td>Delhi</td><td>32.9</td></tr></table>"""
df = pd.read_html(io.StringIO(html))[0]
print(df)`, "Needs lxml (or bs4+html5lib) — included in the offline pack."],
    ["lxml + XPath", r`from lxml import html

doc = html.fromstring("<ul><li><a href='/a'>A</a></li><li><a href='/b'>B</a></li></ul>")
print(doc.xpath("//a/@href"))
print(doc.xpath("//li[2]/a/text()"))`, "XPath: `//a/@href` = every href of every a; `//li[2]` = second li."],
  ],
  err: [["AttributeError: 'NoneType' object has no attribute 'get_text'", "`find()` found nothing. Check the selector, or the content is loaded by JavaScript."], ["Empty results but the browser shows data", "Dynamic page: use Playwright/Selenium or call the site's JSON API."], ["FeatureNotFound: Couldn't find a tree builder with the features you requested: lxml", "Install lxml or use 'html.parser'."], ["403 Forbidden when fetching", "Site blocks scripts; check terms, set a polite User-Agent, or use the official API."]],
  pr: [["Extract all link targets (`href`) from the HTML snippet.", "from bs4 import BeautifulSoup\nhtml = '<p><a href=\"/x\">X</a> and <a href=\"/y\">Y</a></p>'\n# your code here\n", "`[a['href'] for a in soup.find_all('a')]`", "from bs4 import BeautifulSoup\nhtml = '<p><a href=\"/x\">X</a> and <a href=\"/y\">Y</a></p>'\nsoup = BeautifulSoup(html, 'html.parser')\nprint([a['href'] for a in soup.find_all('a')])"]],
  quiz: [["`find()` returns…", ["Always a list", "First match or None", "A string", "An int"], 1, "Test for None before using it."], ["Page content is blank when fetched with requests. Likely cause?", ["Wrong parser", "JavaScript renders the data", "Python bug", "Too many tags"], 1, "Use a real browser tool or find the underlying API."]],
});

L({
  id: "scrapy", mod: "web", t: "Scrapy", pip: "pip install scrapy", browser: false,
  tag: "A full framework for large, multi-page crawling with pipelines, concurrency and politeness.",
  why: "A script with requests + BeautifulSoup is fine for ten pages. For ten thousand pages you need concurrency, retries, throttling, link-following, deduplication and a place to store results. Scrapy supplies all that as a framework.",
  plain: "You write a **Spider** class: a start URL, a `parse` method that yields **items** (data) and new **requests** (links to follow). Scrapy runs many requests concurrently, obeys delays, retries failures, and sends items through **pipelines** (clean → validate → save to CSV/JSON/DB). Run with `scrapy crawl name -O out.json`.",
  docs: "Scrapy's architecture: **Engine**, **Scheduler** (queue of requests), **Downloader**, **Spiders**, **Item Pipelines**, **Middlewares** (hooks for requests/responses). Spiders use **selectors** (`response.css('a::attr(href)')`, `response.xpath(...)`) and `response.follow()` to crawl. **Settings** control `CONCURRENT_REQUESTS`, `DOWNLOAD_DELAY`, `ROBOTSTXT_OBEY`, `USER_AGENT`, `AUTOTHROTTLE_ENABLED`. It's asynchronous (Twisted) so you `yield` rather than loop.",
  terms: [["Spider", "Class describing how to crawl and parse a site."], ["Item", "A dict/class holding scraped fields."], ["Pipeline", "Post-processing: clean, validate, store."], ["Middleware", "Hook for modifying requests/responses."], ["response.follow", "Create a request for a link."], ["selector ::text / ::attr()", "CSS extensions for text and attributes."], ["AutoThrottle", "Adjust speed to the server's response time."], ["ROBOTSTXT_OBEY", "Respect robots.txt."]],
  fns: [
    ["scrapy startproject shop / scrapy genspider books site.com", "Scaffold a project/spider.", "Standard layout.", "Team scraping projects."],
    ["response.css('h3 a::text').getall()", "Extract text.", "Concise selectors.", "Parsing listings."],
    ["yield {'title': ..., 'price': ...}", "Emit an item.", "Streams results.", "Product feeds."],
    ["yield response.follow(next_url, self.parse)", "Follow a link (pagination).", "Crawl whole sites.", "All pages of a catalogue."],
    ["scrapy crawl books -O books.json", "Run and export.", "Built-in feed exports.", "Data deliveries."],
    ["custom ItemPipeline", "Clean and save.", "Separate parsing from storage.", "Writing to Postgres."],
  ],
  ind: ["Search engines, price-comparison sites and market research firms crawl at scale with Scrapy or similar.", "Respectful crawling: honour robots.txt, throttle, identify yourself."],
  ex: [
    ["A complete spider (study mode)", r`import scrapy

class BooksSpider(scrapy.Spider):
    name = "books"
    start_urls = ["https://books.toscrape.com/"]          # a practice site made for scraping
    custom_settings = {"DOWNLOAD_DELAY": 0.5, "ROBOTSTXT_OBEY": True}

    def parse(self, response):
        for book in response.css("article.product_pod"):
            yield {
                "title": book.css("h3 a::attr(title)").get(),
                "price": book.css(".price_color::text").get(),
            }
        next_page = response.css("li.next a::attr(href)").get()
        if next_page:
            yield response.follow(next_page, self.parse)   # pagination

# run:  scrapy runspider books_spider.py -O books.json`, "A spider *yields* data and new requests; Scrapy does the scheduling. `books.toscrape.com` is a site made for practice."],
    ["Pipeline (study mode)", r`from scrapy.exceptions import DropItem

class CleanPricePipeline:
    def process_item(self, item, spider):
        raw = item.get("price")
        if not raw:
            raise DropItem("missing price")
        item["price"] = float(raw.replace("£", ""))
        return item

# enable in settings.py:
# ITEM_PIPELINES = {"shop.pipelines.CleanPricePipeline": 300}`, "Pipelines turn messy scraped text into clean values before saving."],
  ],
  err: [["Crawled 0 pages / empty output", "Selector didn't match, or the page is JavaScript-rendered. Try `scrapy shell URL` to test selectors."], ["DEBUG: Forbidden by robots.txt", "The site disallows that path. Respect it."], ["429 / 403 responses", "You're too fast or blocked: raise `DOWNLOAD_DELAY`, enable AutoThrottle."], ["Twisted reactor can't restart", "A Scrapy process runs once per interpreter; use `CrawlerProcess` once or run as a command."]],
  pr: [["Write the CSS selector expression that extracts all link targets of `<a>` tags inside `div.menu`.", "# response.css('...').getall()\n", "`::attr(href)` gets an attribute.", "# response.css('div.menu a::attr(href)').getall()"]],
  quiz: [["Scrapy spiders…", ["Block while waiting", "Yield items and requests asynchronously", "Only fetch one page", "Need a browser"], 1, "Asynchronous crawling is the point."], ["Which setting makes you polite?", ["DOWNLOAD_DELAY / AUTOTHROTTLE", "DEBUG", "ITEM_PIPELINES", "LOG_FILE"], 0, "Throttle your requests."]],
});

L({
  id: "browser-automation", mod: "web", t: "Playwright & Selenium", pip: "pip install playwright selenium", browser: false,
  tag: "Drive a real browser: click, type, log in, download files and scrape pages built with JavaScript.",
  why: "Many sites load their data with JavaScript after the page opens, or sit behind logins and forms. `requests` only sees the first HTML. A browser-automation tool starts a real Chrome/Firefox, runs the JavaScript, and lets your script click and type like a person. It's also the basis of **end-to-end testing** of websites.",
  plain: "You launch a browser, open a page, find elements, interact, read results. **Playwright** (modern, auto-waits for elements, fast, reliable) is the recommended choice for new work. **Selenium** (older, huge ecosystem, many languages) is what many existing test suites use.",
  docs: "Playwright: **browser → context → page**; a **context** is an isolated session (cookies, storage). **Locators** (`page.get_by_role('button', name='Login')`, `page.locator('css=…')`) are lazy and **auto-wait** for the element to be ready. **Headless** = no visible window. `page.wait_for_selector`, `expect(...)` assertions, `page.screenshot`, `context.storage_state()` to save logins. Selenium: **WebDriver** protocol, `By.CSS_SELECTOR`, **explicit waits** (`WebDriverWait`) versus brittle `time.sleep`. **Flaky** tests = results that vary because of timing.",
  terms: [["headless", "Browser without a visible window."], ["locator / selector", "How you identify an element."], ["auto-wait / explicit wait", "Wait until ready (Playwright does it automatically)."], ["context", "Isolated browser session."], ["storage_state", "Saved cookies/logins to reuse."], ["WebDriver", "Protocol Selenium uses to control browsers."], ["E2E test", "End-to-end test: simulates a real user flow."], ["flaky", "Sometimes passes, sometimes fails due to timing."]],
  fns: [
    ["sync_playwright() → p.chromium.launch(headless=True)", "Start a browser.", "Real rendering + JS.", "Scraping dynamic sites."],
    ["page.goto(url) / page.fill('#user', 'x') / page.click('text=Login')", "Navigate, type, click.", "Do what a person does.", "Filling web forms."],
    ["page.locator('.row').all_inner_texts()", "Read content after JS ran.", "Get the rendered data.", "SPA dashboards."],
    ["page.screenshot(path='a.png') / page.pdf()", "Capture.", "Evidence and reports.", "Visual checks, PDF generation."],
    ["with page.expect_download() as d: page.click(…)", "Download files.", "Automate exports from web portals.", "Monthly report downloads."],
    ["Selenium: driver.find_element(By.CSS_SELECTOR, '…') + WebDriverWait", "Equivalent actions.", "Legacy suites.", "Enterprise QA."],
  ],
  ind: ["QA teams run automated browser tests on every release.", "Back-office automation: download invoices from supplier portals that have no API.", "Prefer an official API when one exists: it is faster and not fragile."],
  ex: [
    ["Playwright script (study mode)", r`# one-time setup on your computer:
#   pip install playwright
#   playwright install chromium
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("https://quotes.toscrape.com/js/")           # content added by JavaScript
    page.wait_for_selector(".quote")
    for q in page.locator(".quote").all():
        print(q.locator(".text").inner_text(), "-", q.locator(".author").inner_text())
    page.screenshot(path="quotes.png")
    browser.close()`, "`quotes.toscrape.com/js/` is a practice site: with plain `requests` you'd see no quotes."],
    ["Log in and reuse the session (study mode)", r`import os
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context()
    page = ctx.new_page()
    page.goto("https://example.com/login")
    page.get_by_label("Email").fill("me@example.com")
    page.get_by_label("Password").fill(os.environ["PASSWORD"])
    page.get_by_role("button", name="Sign in").click()
    page.wait_for_url("**/dashboard")
    ctx.storage_state(path="auth.json")      # reuse next time: new_context(storage_state='auth.json')
    b.close()`, "Saving `storage_state` avoids logging in on every run."],
    ["Selenium equivalent (study mode)", r`from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
try:
    driver.get("https://quotes.toscrape.com/js/")
    WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.CSS_SELECTOR, ".quote")))
    for el in driver.find_elements(By.CSS_SELECTOR, ".quote .text"):
        print(el.text)
finally:
    driver.quit()`, "Selenium needs explicit waits; never rely on `time.sleep`."],
  ],
  err: [["playwright._impl._errors.TimeoutError: Timeout 30000ms exceeded", "Element never appeared: wrong selector, login failed, or page blocked you."], ["Executable doesn't exist (playwright install needed)", "Run `playwright install chromium`."], ["selenium.common.exceptions.NoSuchElementException", "Element not yet there: use an explicit wait; check frames/iframes."], ["Works on laptop, fails on server", "Headless differences: set a viewport, user-agent; run in Docker."]],
  pr: [["Write the Playwright line(s) that click a button labelled 'Download' and save the download to `report.xlsx`.", "# with page.expect_download() as d:\n#     ...\n", "`d.value.save_as(...)`", "# with page.expect_download() as d:\n#     page.get_by_role('button', name='Download').click()\n# d.value.save_as('report.xlsx')"]],
  quiz: [["Why use a browser tool instead of requests?", ["It's faster", "The page content is generated by JavaScript or needs login clicks", "It uses less memory", "It's built in"], 1, "Real rendering is required."], ["Playwright's big advantage?", ["Auto-waiting for elements", "It's older", "No install", "Only Chrome"], 0, "Fewer flaky scripts."]],
});

L({
  id: "pydantic", mod: "web", t: "pydantic", pip: "pip install pydantic",
  tag: "Validate and parse data using Python type hints: API payloads, config, JSON.",
  why: "Data from outside (JSON from APIs, forms, config files) is untrusted: wrong types, missing fields, strange values. Checking each field by hand is tedious and always incomplete. Pydantic lets you *declare* the shape once and validates, converts and documents it automatically with clear error messages.",
  plain: "You write a class whose attributes have type hints: `class User(BaseModel): name: str; age: int`. Then `User(**data)` or `User.model_validate(data)` checks everything and converts what it can (`'42'` → `42`). If something is wrong it raises a `ValidationError` listing every problem. You can add rules (`Field(gt=0)`), custom validators, and export back to dict/JSON.",
  docs: "'Data validation using Python type hints.' A **model** subclasses `BaseModel`; fields have **annotations** and optional **defaults**. **Validation** happens on construction; **coercion** converts compatible values (**lax mode**) unless **strict mode**. `model_validate(obj)`, `model_validate_json(text)`, `model_dump()`, `model_dump_json()` are the v2 API (v1 used `parse_obj`/`.dict()`). **Field constraints** (`gt`, `le`, `min_length`, `pattern`), **validators** (`@field_validator`, `@model_validator`), **Optional/None**, **nested models**. **pydantic-settings** loads config from environment variables.",
  terms: [["BaseModel", "Base class for models."], ["validation / coercion", "Checking / converting types."], ["ValidationError", "Exception listing all field problems."], ["Field(...)", "Constraints and metadata for a field."], ["model_validate / model_dump", "Dict → model / model → dict (v2 names)."], ["Optional[X] / X | None", "May be None."], ["validator", "Your own rule for a field."], ["strict mode", "No type conversion allowed."], ["BaseSettings", "Config loaded from env vars/.env."], ["alias", "Different external name for a field."]],
  fns: [
    ["class M(BaseModel): a: int; b: str = 'x'", "Declare the schema.", "One source of truth.", "FastAPI request/response bodies."],
    ["M.model_validate(dict) / M.model_validate_json(text)", "Parse and validate.", "Stop bad data at the door.", "Reading API responses and files."],
    ["m.model_dump() / model_dump_json()", "Back to dict/JSON.", "Serialise.", "Responding from APIs."],
    ["Field(gt=0, max_length=20, pattern=…)", "Add rules.", "Declarative constraints.", "Quantities, codes."],
    ["@field_validator('email')", "Custom rules.", "Domain checks.", "Normalise or reject values."],
    ["ValidationError.errors()", "Machine-readable errors.", "Return helpful messages.", "API error responses."],
  ],
  ind: ["FastAPI is built on pydantic: request bodies are validated automatically.", "Data pipelines validate each incoming record, routing bad rows to a 'quarantine' table."],
  ex: [
    ["Models, coercion and errors", r`from pydantic import BaseModel, Field, ValidationError
from typing import Optional

class Item(BaseModel):
    name: str = Field(min_length=1)
    qty: int = Field(gt=0)
    price: float
    note: Optional[str] = None

ok = Item(name="Pen", qty="3", price="1.5")       # strings converted!
print(ok, type(ok.qty))
print(ok.model_dump())

try:
    Item(name="", qty=0, price="abc")
except ValidationError as e:
    for err in e.errors():
        print(err["loc"], "->", err["msg"])`, "One `ValidationError` lists *every* problem, not just the first."],
    ["Nested models and JSON", r`from pydantic import BaseModel
from typing import List

class Address(BaseModel):
    city: str
    pin: str

class Customer(BaseModel):
    name: str
    addresses: List[Address]

payload = '{"name": "Asha", "addresses": [{"city": "Pune", "pin": "411001"}]}'
c = Customer.model_validate_json(payload)
print(c.addresses[0].city)
print(c.model_dump_json())`, "Nested JSON becomes nested objects with attribute access."],
    ["Custom validators", r`from pydantic import BaseModel, field_validator

class SignUp(BaseModel):
    email: str
    password: str

    @field_validator("email")
    @classmethod
    def must_be_email(cls, v):
        if "@" not in v:
            raise ValueError("not an email address")
        return v.lower().strip()

print(SignUp(email="  ASHA@Example.com ", password="x").email)
try:
    SignUp(email="nope", password="x")
except Exception as e:
    print(e.errors()[0]["msg"])`, "Validators can both check *and* clean the value they return."],
  ],
  err: [["ValidationError: Input should be a valid integer, unable to parse string as an integer", "Value like 'abc' can't be converted."], ["ValidationError: Field required", "A field without default was missing from the input."], ["AttributeError: 'X' has no attribute 'dict'", "v2 renamed `.dict()` → `.model_dump()`, `parse_obj` → `model_validate`."], ["PydanticUserError: ... field_validator ... must be classmethod", "Add `@classmethod` below the decorator."]],
  pr: [["Create a model `Point` with float `x` and `y`. Validate `{'x': '1.5', 'y': 2}` and print `x + y`.", "from pydantic import BaseModel\n# your code here\n", "`Point.model_validate(data)`", "from pydantic import BaseModel\nclass Point(BaseModel):\n    x: float\n    y: float\np = Point.model_validate({'x': '1.5', 'y': 2})\nprint(p.x + p.y)"]],
  quiz: [["What does pydantic raise on bad input?", ["KeyError", "ValidationError", "TypeError only", "Nothing"], 1, "It collects all problems in one `ValidationError`."], ["In pydantic v2, model → dict is…", [".dict()", ".model_dump()", ".to_dict()", ".json()"], 1, "v2 uses `model_dump`."]],
});

L({
  id: "sqlalchemy", mod: "infra", t: "SQLAlchemy", pip: "pip install sqlalchemy",
  tag: "The Python SQL toolkit and ORM: one way to talk to PostgreSQL, MySQL, SQLite, SQL Server and more.",
  why: "Each database has its own driver, quirks and SQL dialect. SQLAlchemy sits above them: you describe tables as Python classes (ORM) or build queries in Python (Core), and it generates correct SQL for the target database, manages connections, and maps rows to objects. Switch from SQLite on your laptop to PostgreSQL in production by changing one connection string.",
  plain: "Three pieces: an **Engine** (the connection factory, created from a URL like `sqlite:///app.db` or `postgresql+psycopg://user:pw@host/db`), a **Session** (a conversation with the database: add objects, query, commit), and **models** (Python classes that map to tables). Query with `select(User).where(User.age > 18)`.",
  docs: "SQLAlchemy 2.x docs: **Core** (SQL expression language, `Table`, `select()`, `text()`) vs **ORM** (declarative `Mapped[...]` classes, `Session`). The **Engine** holds the **connection pool**. A **Session** tracks changes in a **unit of work** and flushes them on `commit()`. **Relationships** (`relationship()`) link models through **foreign keys**; **lazy loading** fetches related rows on access (watch the **N+1 problem**; fix with `selectinload`). **Migrations** (schema changes over time) are handled by the companion tool **Alembic**. The URL scheme `dialect+driver://…` chooses the database and driver.",
  terms: [["Engine", "Factory for connections; created once per app."], ["Session", "Unit of work: collects changes then commits."], ["ORM / Core", "Objects-to-tables mapping / SQL built in Python."], ["declarative model", "Class that defines a table's columns."], ["relationship / foreign key", "Link between tables."], ["connection pool", "Reuses open connections."], ["N+1 problem", "One query for a list + one per item: slow. Use eager loading."], ["migration (Alembic)", "Versioned schema changes."], ["dialect / driver", "Database flavour / library that connects (psycopg, pyodbc…)."], ["text()", "Write raw SQL safely with bound parameters."]],
  fns: [
    ["create_engine('sqlite:///app.db')", "Create the engine from a URL.", "One place to configure the database.", "Every app."],
    ["class User(Base): id: Mapped[int] = mapped_column(primary_key=True)", "Define a table as a class.", "Python objects instead of SQL strings.", "Web back ends."],
    ["Base.metadata.create_all(engine)", "Create tables.", "Quick setup.", "Tests and prototypes (production uses migrations)."],
    ["with Session(engine) as s: s.add(obj); s.commit()", "Insert/update safely.", "Transaction handled for you.", "Writes."],
    ["s.scalars(select(User).where(User.age > 18).order_by(User.name)).all()", "Query.", "Composable, injection-safe.", "Reads."],
    ["pd.read_sql(text('...'), engine)", "Query straight into pandas.", "Analysis on database tables.", "Reports."],
    ["text('SELECT … WHERE id = :id'), {'id': 5}", "Raw SQL with parameters.", "When the ORM is overkill.", "Complex reporting queries."],
  ],
  ind: ["Most Python web back ends (Flask, FastAPI, Airflow's metadata DB) use SQLAlchemy.", "Data teams use `engine` + pandas to move data between databases and DataFrames."],
  ex: [
    ["ORM: models, insert, query (SQLite in memory)", r`from sqlalchemy import create_engine, select, func, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session

class Base(DeclarativeBase):
    pass

class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    orders: Mapped[list["Order"]] = relationship(back_populates="customer")

class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    amount: Mapped[float]
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    customer: Mapped[Customer] = relationship(back_populates="orders")

engine = create_engine("sqlite://")          # in-memory; change the URL to use PostgreSQL
Base.metadata.create_all(engine)

with Session(engine) as s:
    asha = Customer(name="Asha", orders=[Order(amount=50), Order(amount=70)])
    ravi = Customer(name="Ravi", orders=[Order(amount=20)])
    s.add_all([asha, ravi]); s.commit()

    for c in s.scalars(select(Customer).order_by(Customer.name)):
        print(c.name, [o.amount for o in c.orders])      # relationship = attribute access

    q = (select(Customer.name, func.sum(Order.amount))
         .join(Order).group_by(Customer.name).order_by(func.sum(Order.amount).desc()))
    print(s.execute(q).all())`, "The class definitions *are* the schema. `relationship` lets you write `c.orders` instead of a JOIN."],
    ["Core / raw SQL with parameters", r`from sqlalchemy import create_engine, text

engine = create_engine("sqlite://")
with engine.begin() as conn:                         # begin() = commit at the end
    conn.execute(text("CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT)"))
    conn.execute(text("INSERT INTO t(name) VALUES (:n)"), [{"n": "a"}, {"n": "b"}])
with engine.connect() as conn:
    rows = conn.execute(text("SELECT * FROM t WHERE name = :n"), {"n": "b"}).mappings().all()
    print([dict(r) for r in rows])`, "`:n` placeholders keep you safe from SQL injection."],
    ["SQLAlchemy + pandas", r`import pandas as pd
from sqlalchemy import create_engine

engine = create_engine("sqlite://")
pd.DataFrame({"city": ["Pune", "Delhi", "Pune"], "amount": [10, 20, 30]}).to_sql("sales", engine, index=False)
pd.read_sql("SELECT city, SUM(amount) AS total FROM sales GROUP BY city", engine)`, "`to_sql` / `read_sql` are the two bridges between DataFrames and databases."],
  ],
  err: [["sqlalchemy.exc.OperationalError: no such table", "Tables not created: run `create_all` / migrations; or wrong database URL."], ["sqlalchemy.exc.IntegrityError: UNIQUE/FOREIGN KEY constraint failed", "Duplicate key or referencing a missing parent."], ["DetachedInstanceError", "You accessed a lazy relationship after the session closed. Load it inside the session or use eager loading."], ["sqlalchemy.exc.NoSuchModuleError: Can't load plugin: sqlalchemy.dialects:postgres", "Use `postgresql://` (or `postgresql+psycopg://`)."], ["PendingRollbackError", "A previous error left the transaction invalid: `session.rollback()`."]],
  pr: [["Using the sqlite in-memory engine, create a table with `to_sql` and read back the max `amount`.", "import pandas as pd\nfrom sqlalchemy import create_engine\nengine = create_engine('sqlite://')\n# your code here\n", "`pd.read_sql('SELECT MAX(amount) AS m FROM sales', engine)`", "import pandas as pd\nfrom sqlalchemy import create_engine\nengine = create_engine('sqlite://')\npd.DataFrame({'amount':[5,9,2]}).to_sql('sales', engine, index=False)\nprint(pd.read_sql('SELECT MAX(amount) AS m FROM sales', engine))"]],
  quiz: [["Switching databases mainly means changing…", ["All your classes", "The engine URL", "Python version", "Nothing"], 1, "The dialect and driver in the URL."], ["What does a Session do?", ["Draws charts", "Tracks changes and commits them in a transaction", "Creates the file", "Compiles SQL"], 1, "Unit of work."]],
});

L({
  id: "dbdrivers", mod: "infra", t: "Database drivers: psycopg, pyodbc, mysql-connector", pip: "pip install psycopg[binary] pyodbc mysql-connector-python", browser: "partial",
  tag: "The low-level connectors that actually speak to PostgreSQL, SQL Server and MySQL — all share one DB-API pattern.",
  why: "A database server speaks its own network protocol. A **driver** is the library that implements it so Python can send SQL and receive rows. SQLAlchemy and pandas use drivers underneath; sometimes you use them directly for maximum speed or special features.",
  plain: "Good news: every driver follows the same Python standard (**DB-API 2.0**, PEP 249), which is exactly what you learned in the `sqlite3` lesson: `connect()` → `cursor()` → `execute(sql, params)` → `fetchall()` → `commit()` → `close()`. Only the *connection details* and the *placeholder style* (`?`, `%s`, `:name`) differ.\n\nServers can't be reached from this offline page, so the connection code is study-mode — but you can practise the pattern with sqlite3 right here.",
  docs: "**DB-API 2.0** defines `connect()`, **Connection** (`cursor()`, `commit()`, `rollback()`, `close()`), **Cursor** (`execute`, `executemany`, `fetchone/many/all`, `description`, `rowcount`) and **paramstyle** (`qmark`, `format`, `named`, `pyformat`). **psycopg** (v3) uses `%s` placeholders and supports connection pools and async. **pyodbc** uses `?` and a **connection string** naming an **ODBC driver** installed on the OS (needed for SQL Server). **mysql-connector-python** uses `%s`. A **DSN** (data source name) is a saved connection description. **Connection pooling** reuses connections for speed.",
  terms: [["DB-API / PEP 249", "The standard interface all drivers follow."], ["driver", "Library implementing the server's protocol."], ["connection string / DSN", "Host, port, database, user, password in text."], ["paramstyle", "Placeholder style: ?, %s, :name."], ["ODBC", "A generic database access standard (pyodbc uses it)."], ["connection pool", "Reuse connections instead of reconnecting."], ["autocommit", "Each statement commits immediately."], ["SSL mode", "Whether the connection is encrypted."]],
  fns: [
    ["psycopg.connect('postgresql://user:pw@host/db')", "Connect to PostgreSQL.", "The modern PostgreSQL driver.", "Data engineering, Django/Flask apps."],
    ["pyodbc.connect('DRIVER={ODBC Driver 18 for SQL Server};SERVER=…;DATABASE=…;UID=…;PWD=…')", "Connect to SQL Server (and many others).", "Enterprise standard.", "Corporate reporting databases."],
    ["mysql.connector.connect(host=…, user=…, password=…, database=…)", "Connect to MySQL/MariaDB.", "Official Oracle driver.", "Web hosting stacks (WordPress back ends)."],
    ["cur.execute(sql, params) / cur.fetchall()", "Run and read.", "Same everywhere.", "Everything."],
    ["with conn.cursor() as cur:", "Clean resource handling.", "No leaks.", "Production code."],
    ["conn.commit() / conn.rollback()", "Finish or undo a transaction.", "Consistency.", "Multi-step updates."],
  ],
  ind: ["ETL jobs connect with a driver to extract from one database and load into another.", "Secrets (passwords) come from environment variables or a vault, never from the script."],
  ex: [
    ["The DB-API pattern — practise it here with sqlite3", r`import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, active INTEGER)")
cur.executemany("INSERT INTO users(name, active) VALUES (?, ?)", [("Asha", 1), ("Ravi", 0), ("Mia", 1)])
conn.commit()

cur.execute("SELECT id, name FROM users WHERE active = ?", (1,))
print([d[0] for d in cur.description])     # column names
print(cur.fetchall())
print(cur.rowcount, "rowcount after select is not reliable; for UPDATE it is")
conn.close()`, "Replace `sqlite3` with `psycopg`/`pyodbc`/`mysql.connector` and only the connect line and the placeholder (`%s` or `?`) change."],
    ["PostgreSQL with psycopg (study mode)", r`import os, psycopg

with psycopg.connect(os.environ["DATABASE_URL"]) as conn:      # commits on exit, rolls back on error
    with conn.cursor() as cur:
        cur.execute("SELECT id, name FROM customers WHERE city = %s", ("Pune",))
        for row in cur:
            print(row)
        cur.execute("INSERT INTO audit(msg) VALUES (%s)", ("report run",))`, "`%s` is the placeholder for *every* type, not just strings. Never use f-strings to build SQL."],
    ["SQL Server with pyodbc (study mode)", r`import os, pyodbc

conn_str = (
    "DRIVER={ODBC Driver 18 for SQL Server};"
    f"SERVER={os.environ['DB_HOST']};DATABASE=Sales;"
    f"UID={os.environ['DB_USER']};PWD={os.environ['DB_PASS']};Encrypt=yes"
)
with pyodbc.connect(conn_str) as conn:
    cur = conn.cursor()
    cur.execute("SELECT TOP 5 * FROM Orders WHERE Total > ?", (1000,))
    print(cur.fetchall())`, "pyodbc needs the ODBC driver installed on the operating system as well as the Python package."],
  ],
  err: [["psycopg.OperationalError: connection refused / could not translate host name", "Server isn't running, wrong host/port, or firewall/VPN."], ["pyodbc.InterfaceError: ('IM002', 'Data source name not found…')", "The ODBC driver named in the string isn't installed."], ["mysql.connector.errors.ProgrammingError: 1045 Access denied", "Wrong user/password or no permission from this host."], ["TypeError: not all arguments converted during string formatting", "Wrong paramstyle or wrong number of values."], ["psycopg.errors.InFailedSqlTransaction", "An earlier statement failed; rollback the transaction first."]],
  pr: [["Using sqlite3, insert two rows and then update one with a parameter, printing `cur.rowcount`.", "import sqlite3\ncon = sqlite3.connect(':memory:'); cur = con.cursor()\ncur.execute('CREATE TABLE t(id INTEGER PRIMARY KEY, v INTEGER)')\n# your code here\n", "`cur.execute('UPDATE t SET v = ? WHERE id = ?', (9, 1))`", "import sqlite3\ncon = sqlite3.connect(':memory:'); cur = con.cursor()\ncur.execute('CREATE TABLE t(id INTEGER PRIMARY KEY, v INTEGER)')\ncur.executemany('INSERT INTO t(v) VALUES (?)', [(1,), (2,)])\ncur.execute('UPDATE t SET v = ? WHERE id = ?', (9, 1))\nprint(cur.rowcount)"]],
  quiz: [["What do all these drivers share?", ["Nothing", "The DB-API 2.0 pattern", "The same placeholder", "A GUI"], 1, "connect → cursor → execute → fetch → commit."], ["Where should passwords come from?", ["The script", "Environment variables / secrets manager", "The SQL text", "A comment"], 1, "Keep secrets out of source code."]],
});

L({
  id: "scheduling", mod: "infra", t: "schedule & APScheduler", pip: "pip install schedule apscheduler", browser: "partial",
  tag: "Run Python functions every N minutes, daily at 09:00, or on cron-style rules.",
  why: "Automation means 'without me pressing Run'. Reports every morning, cleanups every hour, API polling every 30 seconds. A scheduler library keeps a process alive that triggers your functions at the right times.",
  plain: "- **schedule**: super simple and human-readable: `schedule.every().day.at('09:00').do(job)`; then loop `run_pending()`. Single process, no persistence.\n- **APScheduler**: more powerful: cron expressions, intervals, one-off dates, background threads, job stores (remember jobs in a database), async support.\n- **Outside Python**: the operating system's own cron / Task Scheduler / systemd timers, or a cloud scheduler, are often *better* because they survive crashes and reboots.\n\nIn this app we can practise the *idea* with the standard library `sched` module.",
  docs: "APScheduler's four building blocks: **triggers** (when: `date`, `interval`, `cron`), **job stores** (where jobs are kept), **executors** (how they run: threads/processes/asyncio), **schedulers** (`BlockingScheduler` keeps the main thread busy; `BackgroundScheduler` runs alongside your program; `AsyncIOScheduler`). A **cron expression** is five fields: minute hour day-of-month month day-of-week. **misfire_grace_time** decides whether a late job still runs; **coalesce** merges missed runs. `schedule` docs: `every(n).unit.do(func, args)`, `run_pending()`, `idle_seconds()`.",
  terms: [["trigger", "The rule for when to run."], ["cron expression", "`30 9 * * 1-5` = 09:30 on weekdays."], ["job store", "Where scheduled jobs are persisted."], ["executor", "Thread/process pool running jobs."], ["BlockingScheduler / BackgroundScheduler", "Takes over main thread / runs in the background."], ["misfire", "A job whose time passed while the scheduler was down."], ["coalesce", "Combine several missed runs into one."], ["idempotent", "Running twice has the same effect as once. Make jobs idempotent."], ["timezone-aware schedule", "Run at 09:00 in a specific zone."]],
  fns: [
    ["schedule.every(10).minutes.do(job)", "Interval jobs.", "Readable.", "Polling an API."],
    ["schedule.every().day.at('09:00').do(job)", "Daily at a time.", "Daily reports.", "Morning summary email."],
    ["while True: schedule.run_pending(); time.sleep(1)", "The runner loop.", "Fires due jobs.", "Simple daemons."],
    ["BackgroundScheduler().add_job(f, 'cron', hour=9, minute=30)", "Cron-style jobs.", "Business calendars.", "Weekday-only jobs."],
    ["scheduler.add_job(f, 'interval', seconds=30, max_instances=1)", "Interval with overlap guard.", "Don't start a run while the previous one is running.", "Long jobs."],
    ["SQLAlchemyJobStore(url=…)", "Persist jobs.", "Survive restarts.", "Production services."],
  ],
  ind: ["Many teams don't run their own scheduler loop: they use cron, Kubernetes CronJobs, or an orchestrator (next lesson) for reliability.", "In-process schedulers fit small apps: a Flask app refreshing a cache every minute."],
  ex: [
    ["A tiny scheduler with the standard library (runs here)", r`import sched, time

events = []
s = sched.scheduler(time.monotonic, time.sleep)

def job(name):
    events.append(name)
    print("running", name)

s.enter(0.2, 1, job, ("second",))
s.enter(0.1, 1, job, ("first",))
s.enter(0.3, 1, job, ("third",))
s.run()                       # blocks until all events are done
print(events)`, "Same concept as `schedule`: a list of (when, what) and a loop that waits. Events run in time order, not insertion order."],
    ["The 'schedule' library (study mode)", r`import schedule, time, logging

def morning_report():
    logging.info("building the report…")

schedule.every().day.at("09:00").do(morning_report)
schedule.every(15).minutes.do(lambda: print("polling API"))
schedule.every().monday.at("08:00").do(lambda: print("weekly job"))

while True:
    schedule.run_pending()
    time.sleep(1)`, "Readable like English, but when the process stops, so does the schedule."],
    ["APScheduler with cron (study mode)", r`from apscheduler.schedulers.blocking import BlockingScheduler
from apscheduler.triggers.cron import CronTrigger

def job():
    print("weekday report")

sched = BlockingScheduler(timezone="Asia/Kolkata")
sched.add_job(job, CronTrigger(day_of_week="mon-fri", hour=9, minute=30),
              max_instances=1, coalesce=True, misfire_grace_time=300)
sched.start()                 # blocks forever`, "`max_instances=1` prevents overlapping runs; `coalesce=True` merges missed runs into one."],
  ],
  err: [["Job never runs", "You forgot the `run_pending()` loop / `scheduler.start()`, or the process exited."], ["Job runs twice", "Two copies of the program (or reloader in dev mode)."], ["Wrong time", "Time zone: configure it explicitly."], ["Jobs pile up", "Job slower than its interval: add `max_instances=1` or a longer interval."], ["Missed run after reboot", "In-process schedulers don't survive; use OS cron / persistent job store."]],
  pr: [["Write the cron expression for 'every weekday at 08:15' as 5 fields.", "# minute hour day month weekday\n", "Weekdays are 1-5.", "# 15 8 * * 1-5"]],
  quiz: [["Which is best for a rock-solid daily job on a server?", ["while True loop in a notebook", "OS cron / managed scheduler", "time.sleep(86400)", "Manual run"], 1, "Platform schedulers survive crashes and reboots."], ["`coalesce=True` does…", ["Deletes jobs", "Merges multiple missed runs into one", "Speeds up", "Adds logging"], 1, "Avoids a stampede after downtime."]],
});

L({
  id: "orchestrators", mod: "infra", t: "Prefect, Airflow & Dagster", pip: "pip install prefect apache-airflow dagster", browser: "partial",
  tag: "Workflow orchestrators: run multi-step pipelines with dependencies, retries, schedules and monitoring.",
  why: "A real data pipeline is many steps: download → validate → transform → load → notify. Steps depend on each other, fail at random (networks!), must retry, run on schedules, and someone must be alerted when they break. A cron line can't express that. Orchestrators model the pipeline as a graph of tasks and handle dependencies, retries, history, alerting and dashboards.",
  plain: "Think: **tasks** (small functions) wired into a **DAG** (directed acyclic graph: no loops, arrows show 'run after'). The orchestrator decides the order, runs independent tasks in parallel, retries failures, remembers what happened, and shows it in a web UI.\n\n- **Airflow**: the industry-standard (most jobs), DAG files, huge ecosystem, heavier to run.\n- **Prefect**: Python-first, decorate normal functions with `@task` / `@flow`; light to start.\n- **Dagster**: models *data assets* (the tables/files produced), great testing and lineage.\n\nThey need servers/databases, so here we practise the *core ideas* with the standard library: a dependency graph (`graphlib`) and a retry decorator.",
  docs: "Airflow: a **DAG** with **operators** (BashOperator, PythonOperator) forming **tasks**; **XCom** passes small values between tasks; **schedule** and **catchup** (backfilling past runs); **executor** (Local/Celery/Kubernetes); **idempotent** tasks. Prefect: **flow** and **task** decorators, **retries**, **deployments**, **work pools**. Dagster: **assets** (`@asset`), **ops/jobs**, **partitions**, **sensors** and **schedules**, **materialization**. Shared vocabulary: **DAG**, **dependency**, **backfill**, **retry with backoff**, **SLA**, **observability**.",
  terms: [["DAG", "Directed acyclic graph: tasks with 'run after' arrows, no cycles."], ["task / operator / op", "One unit of work."], ["flow / pipeline / job", "The whole workflow."], ["asset", "The data product a step creates (Dagster)."], ["backfill / catchup", "Run for past dates you missed."], ["retry / backoff", "Try again, waiting longer each time."], ["XCom", "Airflow's small-message passing between tasks."], ["idempotent", "Safe to re-run: same result."], ["sensor", "Waits for an external event (file arrived)."], ["lineage / observability", "Knowing where data came from and what ran."]],
  fns: [
    ["Prefect: @flow / @task(retries=3, retry_delay_seconds=10)", "Turn functions into a monitored pipeline.", "Minimal change to normal Python.", "Data teams starting out."],
    ["Airflow: with DAG(dag_id, schedule='@daily', start_date=…): a >> b >> c", "Define dependencies.", "Industry-standard scheduler.", "Large enterprise data platforms."],
    ["Dagster: @asset def cleaned(raw): …", "Declare data assets and their inputs.", "Dependencies follow function arguments; easy testing.", "Analytics engineering."],
    ["retries / timeouts / alerts", "Make failure survivable.", "Networks and APIs fail.", "Every production pipeline."],
    ["backfill / catchup", "Reprocess history.", "Fix past data after a bug.", "Recomputing last quarter."],
    ["run history UI", "See status and logs.", "Debug quickly.", "On-call engineers."],
  ],
  ind: ["Nearly every data-driven company runs Airflow, Prefect or Dagster behind its dashboards, ML training and reports.", "Design rule: tasks should be small, idempotent and safe to retry."],
  ex: [
    ["A dependency graph with the standard library (runs here)", r`from graphlib import TopologicalSorter

# task: the tasks it depends on
dag = {
    "download":  [],
    "validate":  ["download"],
    "transform": ["validate"],
    "load_db":   ["transform"],
    "make_chart":["transform"],
    "email":     ["load_db", "make_chart"],
}
ts = TopologicalSorter(dag)
ts.prepare()
step = 1
while ts.is_active():
    ready = ts.get_ready()                  # tasks whose dependencies are done
    print(f"step {step}: can run in parallel -> {ready}")
    ts.done(*ready)
    step += 1`, "This is the heart of Airflow/Prefect/Dagster: compute an order, run independent tasks together."],
    ["Retries with backoff (runs here)", r`import time, random

def retry(times=4, delay=0.05):
    def wrap(fn):
        def inner(*a, **k):
            for attempt in range(1, times + 1):
                try:
                    return fn(*a, **k)
                except Exception as e:
                    print(f"attempt {attempt} failed: {e}")
                    if attempt == times:
                        raise
                    time.sleep(delay * 2 ** (attempt - 1))     # exponential backoff
        return inner
    return wrap

random.seed(3)
@retry()
def flaky_api():
    if random.random() < 0.7:
        raise ConnectionError("temporary network problem")
    return "data"

print(flaky_api())`, "Exactly what `@task(retries=3)` does for you. Note: retrying is only safe if the task is idempotent."],
    ["Prefect (study mode)", r`from prefect import flow, task

@task(retries=3, retry_delay_seconds=10)
def extract():
    return [1, 2, 3]

@task
def transform(rows):
    return [r * 10 for r in rows]

@task
def load(rows):
    print("loaded", rows)

@flow(name="daily-etl", log_prints=True)
def etl():
    load(transform(extract()))

if __name__ == "__main__":
    etl()`, "Ordinary functions plus decorators. Prefect records each run, retries failures and shows it in its UI."],
    ["Airflow DAG (study mode)", r`from datetime import datetime
from airflow import DAG
from airflow.operators.python import PythonOperator

def extract(): print("extract")
def transform(): print("transform")
def load(): print("load")

with DAG("daily_etl", start_date=datetime(2026, 1, 1), schedule="@daily", catchup=False) as dag:
    t1 = PythonOperator(task_id="extract", python_callable=extract, retries=2)
    t2 = PythonOperator(task_id="transform", python_callable=transform)
    t3 = PythonOperator(task_id="load", python_callable=load)
    t1 >> t2 >> t3          # '>>' means 'then'`, "`>>` draws the arrows of the DAG."],
  ],
  err: [["CycleError: nodes are in a cycle", "A depends on B depends on A. A DAG can't have loops."], ["Airflow: DAG not showing in the UI", "Syntax/import error in the file, or it's outside the dags folder."], ["Task succeeds but data is duplicated", "The task isn't idempotent: use upsert / overwrite-by-partition."], ["Pipeline silently stale", "No alerting: add failure callbacks / notifications."]],
  pr: [["Add one more task `report` that depends on `email` to the graph and print the steps again (edit the first example).", "# edit the example above, then run it\n", "Add the key `\"report\": [\"email\"]`.", "# dag['report'] = ['email']"]],
  quiz: [["What does 'DAG' mean?", ["Data And Graph", "Directed acyclic graph: tasks with dependencies, no loops", "Database", "Daily Agenda"], 1, "Order of execution is derived from dependencies."], ["Why must tasks be idempotent?", ["Speed", "Retries and backfills may run them again", "Style", "Memory"], 1, "Re-running must not corrupt data."]],
});

L({
  id: "choose", mod: "choose", t: "Quick comparison: when to pick what", pip: "decision guide",
  tag: "Which tool for which job, what to try next, and the one rule that prevents over-engineering.",
  why: "Beginners often pick the most powerful tool and drown in complexity; experts pick the simplest tool that works and upgrade only when a real limit appears. This lesson turns the whole catalogue into decisions.",
  plain: "**The practical rule:** start with *one* tool per job — for example **pandas + Matplotlib** for analysis, and **pathlib + requests + openpyxl** for automation. Add specialised tools (Polars, Playwright, Prefect…) *only when a project hits a specific limit* you can name: 'this takes 40 minutes and RAM is full' (→ Polars/DuckDB), 'the data appears only after JavaScript runs' (→ Playwright), 'I need retries and dependencies' (→ an orchestrator).",
  docs: "Documentation pages for tools often say 'when to use' and 'alternatives'. Words to look for: **scales to** (size limits), **in-process vs client/server** (needs infrastructure?), **eager vs lazy** (runs now vs builds a plan), **sync vs async**, **maintained / deprecated** (is it alive?), and **license**. Choosing is trading **simplicity**, **speed**, **features** and **team familiarity**.",
  terms: [["eager vs lazy", "Execute now vs build a plan and execute later."], ["in-process vs server", "Runs inside your program vs needs a separate running service."], ["scales to", "The data/traffic size where it still works well."], ["sync vs async", "One thing at a time vs many waits overlapped."], ["legacy", "Older but still widely used (Selenium, xlrd)."], ["premature optimisation", "Using a complex tool before you have the problem."], ["YAGNI", "'You aren't gonna need it': don't add what you don't yet need."]],
  fns: [
    ["Table cleaning & analysis → pandas", "Alternative / next step: **Polars** or **DuckDB** (for speed and scale).", "pandas is the default everyone knows.", "Switch when data no longer fits comfortably in memory or time."],
    ["Quick static & statistical charts → Seaborn + Matplotlib", "Next step: **Plotly** (for interactivity).", "Static images are enough for most reports.", "Plotly when stakeholders need to hover and zoom."],
    ["REST APIs & JSON → requests", "Next step: **httpx + pydantic**.", "requests is simplest.", "httpx for async/HTTP2; pydantic to validate responses."],
    ["Excel files (.xlsx) → openpyxl", "Alternative: **pandas** (`read_excel` / `to_excel`).", "openpyxl for cells/formulas/formatting; pandas for plain tables.", "XlsxWriter when you only create fancy new reports."],
    ["Dynamic websites / logins → Playwright", "Alternative: **Selenium** (legacy) or **Scrapy** (crawling).", "Playwright is modern and auto-waits.", "Scrapy for thousands of static pages."],
    ["Files, dates, text, config → standard library", "pathlib, datetime, re, json, logging, argparse.", "No installs, always available.", "Reach for these before any package."],
    ["Small local database → sqlite3", "Next step: **SQLAlchemy** + PostgreSQL.", "Zero setup.", "When multiple users/servers need it."],
    ["Run it every day → cron / schedule", "Next step: **APScheduler**, then **Prefect/Airflow/Dagster**.", "Match the tool to the failure cost.", "Orchestrator when you need dependencies, retries, history."],
  ],
  ind: ["Hiring managers value engineers who can justify a tool choice: 'we used pandas because the data is 200 MB; we'd move to Polars/DuckDB beyond a few GB'.", "Maintenance cost is real: every extra dependency is something that can break, need updates, or confuse a teammate."],
  ex: [
    ["A decision helper you can extend", r`def pick(task, rows=0, needs_js=False, interactive=False):
    if task == "table":
        return "pandas" if rows < 5_000_000 else "Polars or DuckDB"
    if task == "chart":
        return "Plotly" if interactive else "Seaborn + Matplotlib"
    if task == "web":
        return "Playwright" if needs_js else "requests + BeautifulSoup"
    if task == "excel":
        return "pandas (plain table) or openpyxl (cells, formulas, styles)"
    return "start with the standard library"

for args in [("table", 20_000), ("table", 80_000_000), ("web", 0, True), ("chart", 0, False, True), ("excel",)]:
    print(args, "->", pick(*args))`, "Real decisions have more inputs, but writing them down as rules is how teams create their own 'tool guide'."],
    ["Measure before you switch", r`import time, random
data = [random.random() for _ in range(2_000_000)]

t = time.perf_counter(); s1 = sum(x * 2 for x in data); a = time.perf_counter() - t
try:
    import numpy as np
    arr = np.array(data)
    t = time.perf_counter(); s2 = (arr * 2).sum(); b = time.perf_counter() - t
    print(f"python loop {a:.3f}s vs numpy {b:.4f}s")
except ImportError:
    print(f"python loop {a:.3f}s (NumPy not available here)")`, "The rule behind the rule: *measure*. If the simple tool is fast enough, you are done."],
  ],
  err: [["'It's slow, I'll rewrite in a faster tool'", "First profile: is it the data load, a loop, or the network? Often a 3-line vectorisation fixes it."], ["'Every project needs Airflow'", "Cron + logging solves 80% of schedules. Pick the orchestrator when dependencies/retries appear."], ["'I copied a tutorial using 8 libraries'", "Delete libraries until it stops working; keep what you need."]],
  pr: [["For each situation write ONE tool: (a) 30 MB CSV report, (b) 60 GB of logs on one laptop, (c) a site that loads prices with JavaScript, (d) email an Excel file daily.", "# a) \n# b) \n# c) \n# d) \n", "Think: simplest tool that works.", "# a) pandas\n# b) Polars or DuckDB\n# c) Playwright\n# d) pandas/openpyxl + smtplib + cron (or schedule)"]],
  quiz: [["The practical rule says…", ["Use the newest tool", "One tool per job; add specialised tools when you hit a specific limit", "Always use Spark", "Never use libraries"], 1, "Complexity must be earned."], ["Data too big for pandas on one machine. First try…", ["Excel", "Polars or DuckDB", "Selenium", "Jinja2"], 1, "They are built for larger-than-comfortable data."]],
});
