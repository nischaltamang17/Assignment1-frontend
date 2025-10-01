[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/b5_E0Eix)
# Assignment 1: Basic Flashcard Generator (Introduction to JavaScript and DOM Manipulation)

**Weight:** 20%  
**Submission:** Via GitHub Classroom (starter files provided)

[Clone](#cloning-instructions) this repo to your computer and then follow the specs below to complete this assignment. When you are done, [submit](#submission-instructions) your solution. Also be sure to put your name in the required parts of your assignment submission.

----

## Cloning Instructions

Follow these instructions to clone this repository to your computer.

1. Open **Visual Studio Code**.
1. Open the command palette and type `clone`. Select the `Git: Clone` option.
   - *Press either <kbd>F1</kbd> **or** <kbd>ctrl</kbd> + <kbd>shift</kbd> + <kbd>p</kbd> to open the command palette.*
1. Click `Clone from GitHub` and follow the prompts.
1. When a pop-up appears in VS Code to open the repository, open it in the current window.

## Submission Instructions

> *Note: Unless your instructor explicitly offers different submission instructions, you are expected to follow the process outlined here.*

**All** your work for this assignment should be done on a ***local copy* of the assignment** that exists on ***your* computer**.

To submit your work, perform the git *commit* and *push* process demonstrated by your instructor.

> **Do not upload** your assignment submission using GitHub's file-upload feature. Your instructor may assign a mark of zero (0%) for this assignment if you upload file(s) instead of using the git *commit* and *push* process.

## Overview

In this assignment, you will build a simple interactive flashcard generator using JavaScript. You’ll use built-in browser functions (`prompt`, `alert`, `confirm`) and basic DOM manipulation techniques (`innerText`, `innerHTML`) to dynamically create and manage flashcards—without using event listeners or complex data structures.

## Learning Outcomes Addressed

- Apply JavaScript fundamentals to create and modify HTML content in a client-side environment. This assignment helps you practice using JavaScript variables, functions, and built-in methods to manipulate webpage content using the Document Object Model (DOM).

- Employ DOM manipulation techniques to enhance user interaction. In this assignment, you will dynamically update the user interface by inserting content into the page structure using `innerText` and `innerHTML`, simulating basic user-driven interactions without event listeners.

## What You’ll Build

A flashcard application that includes:

- A topic title set by the user using `prompt()` and displayed via `innerText`.
- A set of term-definition flashcards added dynamically using `innerHTML`.
- Built-in interaction via `prompt`, `alert`, and `confirm`.

## Assignment Tasks

### 0. Prepare the Development Environment
- Run `npm i` to install the necessary ESLint and Vite packages.
- Link the CSS and JS files properly in the index.html file.

### 1. Flashcard Topic Setup
- When the page loads, use prompt() to ask the user for a flashcard topic (e.g., "JavaScript Terms").
- The topic should be displayed as **text** in the `<h1>` element.
- If the user does not enter a topic (i.e. the returned value is empty or null), display the default title like My **Flashcards**.

### 2. Adding Terms and Definitions
- Use prompt() to ask for a term and another prompt() for the definition.
- If the user enters an empty term or definition, show an alert() indicating that input cannot be empty.
- Each term/definition pair should be added to the page inside the `div.flashcards` element.

### 3. Displaying Flashcards
- Each term/definition pair should be wrapped in a `<div class="card">` inside the flashcards container.
- Example format:

```html
<section class="card">
  <h3 class="term">Some Term</h3>
  <p class="definition">The definition for Some Term</p>
</section>
```

- New flashcards should be appended dynamically inside the container.

### 4. Clearing Flashcards
Clearing Flashcards
- Once the user has completed entering cards, set a timer to wait 3 seconds before calling confirm() to ask the user if they want to clear all flashcards.
- If confirmed, reload the paage using the `window.location` property.

## Starter Files

You will receive a GitHub Classroom repository with the following:

- `index.html` – Base structure with an `<h2>` element and a container `<div>` for flashcards.
- `css/styles.css` – A basic stylesheet (use as needed).
- `js/main.js` – JavaScript file where you will write your logic.
- `README.md` – Assignment summary and instructions.

Your repository also includes **GitHub Actions** for automated testing and feedback.

## Sample Application Run

![Sample application run](media/1150-assign-01.gif)

## Evaluation Criteria (20 Marks Total)

**NOTE: You must demonstrate incremental development of your solution. This means that you must begin work on your solution as soon as possible and commit often to the assignment repository. Each commit must demonstrate functional improvements to the solution. Failure to show incremental work during the assignment period will result in loss of marks of up to 20%.**
 
**Additionally, you are encouraged to use external resources to help you learn what is needed for the assignment. However, if you submit code that differs greatly from what was demonstrated in class it must be documented (e.g. comments, citations, etc.) and you may be asked to provide a verbal explanation of how the code works to your instructor. Failure to explain any code you submitted will be considered as potential evidence of academic misconduct and may trigger an investigation, potentially resulting in further consequences.**

| Criteria                         | Marks | Description |
|----------------------------------|-------|-------------|
| Flashcard Topic Handling         | 5     | Uses `prompt()` to get a topic and updates the page using `innerText`. |
| Adding Flashcards                | 5     | Dynamically builds and appends cards using `innerHTML`. |
| Built-in Functions & Interaction | 4     | Effectively uses `prompt()`, `alert()`, and `confirm()` for user interaction. |
| Clearing Flashcards              | 3     | Uses `confirm()` to clear the content and resets `innerHTML`. |
| Code Structure & Readability     | 3     | Code is modular, well-indented, and clearly commented. |

## Tips for Success

- Use `prompt()` loops for smooth user flow.
- Keep your code simple and focused completing the necessary tasks.
- Test all edge cases (e.g., empty inputs, confirm cancels).
- Comment your logic for clarity.

## Submission Instructions

1. Complete your solution in your GitHub Classroom repository.
2. Push commits regularly with clear messages during development to track progress.
3. Automated tests will run via GitHub Actions to evaluate your submission.
