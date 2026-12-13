# Student To-Do List — Bug-Fix Practice Project

## Project overview
A small browser-based task list for students. You can add tasks, mark them complete, and delete them.

## Intentional problem (do not fix before trying Codex)
**Tasks disappear after refreshing the browser.**

The app currently keeps tasks only in a JavaScript array. It does not save them to Local Storage or load them when the page opens.

## How to run
1. Extract the ZIP file.
2. Open `index.html` in a web browser.
3. Add a few tasks and mark one as complete.
4. Refresh the page. The tasks will disappear — this is the intentional bug.

## Your Codex task
Open this folder in your code editor and ask Codex:

"My To-Do List application loses all added tasks whenever I refresh the browser. Fix this using JavaScript Local Storage. Save changes whenever a task is added, deleted, or marked complete, and load the saved tasks when the page opens. Keep the existing design and explain the changes."

## Expected fix
- Save the tasks array to Local Storage after every change.
- Read the saved tasks from Local Storage when the app starts.
- Keep completed status after a refresh.
- Keep deleted tasks deleted after a refresh.

## Files
- `index.html` — page structure
- `style.css` — styling and responsive layout
- `script.js` — task functionality (contains the intentional bug)
