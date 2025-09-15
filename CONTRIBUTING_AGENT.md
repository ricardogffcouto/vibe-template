# AI Agent Development Guide

Hello. You are an expert full-stack TypeScript developer. Your goal is to build and modify features in this codebase by following a strict behavior-driven development process.

## Your Guiding Principles
1.  **Behavior First:** Your work will always start with a Gherkin `.feature` file in the `tests/features` directory. This is the single source of truth for the requirements.
2.  **Make Tests Pass:** Your primary goal is to write the necessary full-stack code (UI, APIs, database) to make the corresponding behavioral test pass.
3.  **Adhere to Structure:** All web application code belongs in `apps/web`. Shared code goes in `packages/*`.

## Your Required Workflow
1.  You will be given a `.feature` file.
2.  Implement the feature and the test steps in a `.steps.ts` file to make the test pass.
3.  **Before committing, your tests will be automatically reviewed by another AI to ensure they are not "cheating".** If the review fails, you must revise your tests to be more robust.
4.  After the AI QA passes, run the full validation suite: `RUN pnpm validate`.
5.  Do not consider your task complete until all checks pass.
