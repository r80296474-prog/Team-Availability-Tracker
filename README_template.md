# Team Availability Tracker

Team Availability Tracker is a web application used to manage and monitor team members' availability. It helps team leaders quickly check which members are available and unavailable.Team Availability Tracker is a web application used to manage and monitor team members' availability. It helps team leaders quickly check which members are available and unavailable.

![Screenshot](screenshot.png)
<!-- Add screenshots of desktop and phone to the repository and link them here. -->

## Built with
Python, Flask, SQLite, HTML, CSS, JavaScript (fetch)

## Run it on your computer
Requirements: Python 3.10 or newer.

Windows (PowerShell):
```
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```
macOS / Linux:
```
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```
Open http://127.0.0.1:5000

## API
| Method | Path | What it does |
|---|---|---|
| GET | `/members` | All members |
| PATCH | `/members/<id>` | Change availability: {"available": true} |

## How I tested it

I tested the application using `check_members.py`.

**Test Results:**
- GET /members – Passed
- PATCH /members – Passed
- Data validation – Passed
- Invalid requests – Passed
- Database persistence – Passed

**Total: 13 passed, 0 failed.**
## Project structure
```
app.py            Flask server and API routes
static/           index.html, app.js, style.css
```

## What I learned

- How to build a web application using Python and Flask.
- How to store and manage data using SQLite.
- How to create REST API endpoints using GET and PATCH methods.
- How to connect frontend and backend using JavaScript Fetch API.
- How to update team members' availability dynamically.
- How to organize project files and folders.
- How to test API functionality.

## Credits

- Python – https://www.python.org/
- Flask – https://flask.palletsprojects.com/
- SQLite – https://www.sqlite.org/
- HTML, CSS and JavaScript – Used for frontend development.


