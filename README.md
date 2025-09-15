This `README.md` file explains the template's philosophy, its strict BDD workflow, and provides a clear guide on how to use it with an AI agent to build applications with confidence.

-----

# Vibe Template: An AI-First, Behavior-Driven Framework

[](https://opensource.org/licenses/MIT)
[](https://www.google.com/search?q=CONTRIBUTING.md)

This is a highly opinionated project template designed for **Day 1 simplicity and confidence**. Its primary goal is to allow anyone, including non-technical users, to develop full-stack web applications by collaborating with AI agents.

The entire workflow is built around one core idea: **behavior is the contract**. A human describes what the application should do in plain English, and a series of automated checks and AI agents ensure it gets built correctly.

-----

## Core Principles

This template is designed to minimize cognitive load and maximize confidence by adhering to four key principles.

  * **Behavior is the Contract:** All development starts with a human-readable `.feature` file written in Gherkin. This file is the single source of truth for what a feature should do, making it understandable to everyone on the team, regardless of their technical background.
  * **AI Writes the Code:** The primary role of the AI agent is to take a failing behavioral test (defined in the `.feature` file) and write the necessary frontend and backend code to make it pass.
  * **An AI Reviews the Tests:** To prevent the development agent from "cheating" with trivial or meaningless tests, a separate "QA Agent" automatically reviews all test code before it can be committed. This safeguard ensures that the tests are genuinely validating the behavior.
  * **Strictness by Default:** The project is configured with strict static analysis tools (`TypeScript`, `ESLint`, `Prettier`) and pre-commit hooks. This catches errors early, enforces a consistent code style, and ensures a high-quality codebase without manual effort.

-----

## Tech Stack

This template integrates a modern, type-safe, and efficient set of tools:

  * **Package Manager:** **pnpm** (for strict and fast dependency management in a monorepo).
  * **Framework:** **Next.js** (for a full-stack web application with React).
  * **Testing:** **Playwright** with **playwright-bdd** (for end-to-end, behavior-driven tests).
  * **Language:** **TypeScript** (for type safety).
  * **Styling:** **Tailwind CSS** (for utility-first styling).
  * **Automation:** **Husky** (for running pre-commit hooks).
  * **Code Quality:** **ESLint** & **Prettier** (for strict linting and formatting).

-----

## Getting Started

### Prerequisites

  * [Node.js](https://nodejs.org/) (LTS version)
  * [pnpm](https://pnpm.io/installation) (install with `npm install -g pnpm`)

### Installation

1.  Use the `setup.sh` script to create a new project:
    ```bash
    ./setup.sh my-new-app
    cd my-new-app
    ```
2.  **Set up your environment variables:** Rename the `.env.example` file to `.env` and add your OpenAI API key. This is required for the AI Test Reviewer hook.
    ```bash
    mv .env.example .env
    # Now, open .env and add your key
    ```
3.  **Install dependencies:**
    ```bash
    pnpm install
    ```
4.  **Run the development server:**
    ```bash
    pnpm dev
    ```

The web application will be available at `http://localhost:3000`.

-----

## How to Work with an AI Agent

This template is designed for a simple, three-step workflow.

### Step 1: Define the Behavior (The Human's Job)

Your task is to describe the feature you want. Create a new file in the `tests/features/` directory with a `.feature` extension.

For example, to create a login feature, you would create `tests/features/login.feature`:

```gherkin
Feature: User Login

  Scenario: A registered user logs in successfully
    Given I have a user account with email "user@example.com" and password "password123"
    And I am on the "/login" page
    When I fill in "email" with "user@example.com"
    And I fill in "password" with "password123"
    And I click the "Log In" button
    Then I should be on the "/dashboard" page
    And I should see the text "Welcome back!"
```

### Step 2: Prompt the Agent (The AI's Job)

Now, run the test. It will fail because the code doesn't exist yet. Give your AI agent the `.feature` file and a clear prompt:

> "Here is a new Gherkin file located at `tests/features/login.feature`. Your task is to implement the necessary full-stack code (React components, test steps, API routes, and database logic) to make this test pass when I run `pnpm test:e2e`. You are not allowed to change the `.feature` file."

### Step 3: Run and Commit with Confidence

1.  **Run the tests** to see the agent's progress.
    ```bash
    pnpm test:e2e
    ```
2.  **Commit the code.** When you are ready to commit, the automated safeguards will kick in:
      * **The AI Test Reviewer** will inspect the test code to ensure it's not cheating.
      * **The Validation Script** will run linters, formatters, type-checkers, and the full test suite.

If all checks pass, your commit is successful, and you can be confident that the new feature works exactly as you described.

-----

## Key Scripts

  * `pnpm dev`: Starts the Next.js development server.
  * `pnpm test:e2e`: Runs the Playwright behavioral tests.
  * `pnpm validate`: Runs the full suite of quality checks (formatting, linting, type-checking, and tests).
  * `pnpm format`: Formats all code with Prettier.
  * `pnpm lint`: Lints all code with ESLint.

-----

## Project Structure

This is a monorepo, designed for clean separation of concerns:

  * `/apps`: Contains the deployable applications (e.g., `web`).
  * `/packages`: Contains shared code used by the apps (e.g., `ui`, `types`).
  * `/tests`: Contains all the end-to-end behavioral tests.
  * `/scripts`: Contains helper scripts, including the AI Test Reviewer.