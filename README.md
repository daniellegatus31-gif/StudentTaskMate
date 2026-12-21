# StudentTaskMate

**Student Task and Deadline Tracker** — a responsive browser prototype designed to help students organize school tasks and monitor deadlines.

## Project overview

StudentTaskMate provides a simple student dashboard where users can add school tasks, assign a subject and due date, filter tasks, mark work as completed, and delete tasks.

## Current prototype features

- Dashboard summary showing total, pending, and completed tasks
- Add a task with title, subject, and due date
- View all tasks, pending tasks, or completed tasks
- Mark a task as completed or pending
- Delete a task
- Sample tasks for demonstration
- Responsive layout for desktop and mobile-sized screens
- Basic empty state when a selected filter has no tasks

## Technology stack

- HTML5
- CSS3
- Vanilla JavaScript

**Planned mobile packaging:** Capacitor may be evaluated in a later development stage to package the web application for Android. This repository currently contains a browser prototype, not a compiled Android APK.

## Run the project

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

For local development, you may also open the folder in Visual Studio Code and use a local preview extension.

## Data and limitations at this checkpoint

Tasks are stored in JavaScript memory only. Changes are temporary and reset when the page is refreshed or reopened. No database, account system, cloud service, or persistent local storage is implemented in this Weeks 1–2 prototype.

## Suggested usability checks

- Add a task with a title, subject, and due date.
- Switch between All, Pending, and Done filters.
- Mark a pending task as completed and confirm the summary changes.
- Delete a task and confirm it disappears.
- Check the layout at a narrow/mobile screen width.
- Refresh the page and observe that the in-memory task changes reset.

Record actual test results and screenshots separately for the course submission. Do not report a test as completed until it has been performed.

## Project status

Weeks 1–2 navigable prototype / starter implementation. Features and implementation details may change as the project is developed.