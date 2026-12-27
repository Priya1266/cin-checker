# CIN and LLPIN checker

## You

I have received a take-home technical assignment from FileSure as part of their recruitment process. I want you to work with me on this project as my AI development assistant.

I don't want a basic college-level project or something that just looks like a coding assignment. I want to build something that looks like a real product that could be launched on FileSure's website tomorrow.

Please understand the requirements carefully before starting.

PROJECT: CIN CHECKER

1. What I need to build

FileSure provides information about Indian companies and LLPs, including their official company records, directors, financials and MCA documents.

My assignment is to build a web application where a user can paste multiple Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs), one per line.

The application should analyse every input and display what each number means.

For every entry, I need the following information:

1. Whether the CIN/LLPIN is valid or invalid.
2. If invalid, clearly explain exactly what is wrong.
3. Whether it is a Company or LLP.
4. Whether the company is Listed or Unlisted.
5. State of registration.
6. Year of incorporation.
7. Company type, such as Public Limited, Private Limited, One Person Company, Government Company, etc., wherever the format supports identification.

The application must support multiple entries in one submission.

Example CIN:
L17110MH1973PLC019786

Example LLPIN:
AAA-1234

These are examples from the assignment, not the only inputs the application should support.

2. First, research the actual CIN and LLPIN formats

Before writing code, research how Indian CINs and LLPINs are structured.

I don't want you to make assumptions about the format.

Understand and document:

- The 21-character CIN structure.
- Meaning of the first character (listed/unlisted).
- Meaning of the industry classification digits.
- State identification codes.
- Incorporation year.
- Company classification codes.
- Registration number.
- Actual LLPIN structure and validation rules.
- Valid state and union territory codes.
- Recognised company classification codes.

Use reliable sources, preferably official Ministry of Corporate Affairs (MCA) documentation and other trustworthy references.

Important: Do not invent classification codes or state mappings. If a code is uncertain or cannot be verified, clearly mention that.

I want you to distinguish between:

- Structural validation: whether an identifier follows the recognised format and contains valid codes.
- Official existence verification: whether that company or LLP actually exists in MCA records.

Unless we have access to a reliable official verification API, do not claim that the application confirms the actual existence or registration status of a company.

The application should honestly communicate this limitation.

3. Technology and development approach

I am developing on Windows 11.

I am comfortable following technical instructions, but I want you to explain the development process step by step.

Choose a technology stack that is:

- Free to develop and deploy.
- Suitable for a professional web application.
- Easy to maintain.
- Responsive on desktop and mobile.
- Compatible with free hosting platforms.

I am comfortable using HTML, CSS and JavaScript, and you can use a lightweight framework if there is a clear reason.

Prefer a simple, reliable architecture over unnecessary complexity.

I want the application to work without requiring a backend or paid API if possible.

GitHub Pages, Vercel or Netlify can be used for deployment.

Explain why you choose the stack.

4. Design expectations

This is extremely important.

Imagine that a CA, lawyer, company secretary or business owner is visiting the page for the first time.

The interface should immediately feel like a professional business tool.

I don't want a typical student project design.

Design direction:

- Modern, clean and professional.
- Premium SaaS-style interface.
- Excellent typography and spacing.
- Professional colour palette.
- Clear visual hierarchy.
- Subtle animations and transitions.
- Well-designed input area.
- Beautiful results table or cards.
- Clear success and error indicators.
- Responsive mobile layout.

Take inspiration from modern financial and business SaaS products.

The application should have:

Header

- Professional product name: CIN Checker.
- Small FileSure-inspired branding, without pretending to be an official FileSure product.
- Short description of what the tool does.

Main section

- Clear heading explaining the purpose.
- Large multiline input box.
- Placeholder showing sample CIN and LLPIN entries.
- A small indication that users should enter one identifier per line.
- Validate button.
- Clear button.
- Example input option.

Results section

- Total entries.
- Valid entries.
- Invalid entries.
- Results displayed in an organised and readable format.
- Individual error explanations.
- Relevant information extracted from each identifier.

Additional features

- Download results as CSV.
- Copy results.
- Empty input state.
- Loading state if processing takes time.
- Helpful error messages.
- Long-input handling.
- Mobile-friendly results.

Don't overcrowd the page. Keep it elegant and easy to understand.

5. Validation logic and functionality

This is the most important technical part.

Build a proper validation engine rather than relying on a single regular expression.

The application should:

1. Accept multiple identifiers separated by new lines.
2. Remove unnecessary leading and trailing spaces.
3. Ignore empty lines.
4. Handle lowercase and uppercase input appropriately.
5. Recognise CIN and LLPIN formats.
6. Identify malformed identifiers.
7. Explain the exact reason for invalid entries.
8. Extract the available information from valid-looking identifiers.
9. Handle duplicate entries sensibly.
10. Continue processing other entries even if one entry is invalid.

For CIN validation, check the following independently:

- Total character length.
- First character.
- Numeric industry classification.
- State code.
- Incorporation year.
- Company classification code.
- Registration number.
- Any other relevant structural constraints established by your research.

For LLPIN validation, implement the actual researched format and its constraints. Don't simply treat every seven-character string as valid.

Give specific error messages instead of generic messages.

For example, explain whether an identifier has an incorrect length, unsupported state code, invalid classification code or incorrect character in a particular position.

Also distinguish between a valid format and an identifier that is merely syntactically valid. Never claim that an identifier is officially registered unless it has been verified through an authoritative source.

6. Architecture and code quality

Keep the code organised.

I want separate modules for:

- Input processing.
- CIN validation.
- LLPIN validation.
- State code mapping.
- Company type mapping.
- Result generation.
- CSV export.
- User interface.

Avoid putting the entire application into one massive JavaScript function.

Use meaningful variable names and functions.

Add comments where the logic needs explanation, especially the CIN and LLPIN parsing logic.

Handle unexpected inputs safely.

Don't use unnecessary dependencies.

The code should be understandable enough that I can explain the overall architecture during an interview.

7. Testing

Do not stop after generating the code.

Create a proper test suite covering different scenarios.

Include:

- Valid-looking CIN examples.
- Invalid-length CINs.
- Invalid first characters.
- Invalid state codes.
- Invalid company classification codes.
- Incorrect year values.
- Incorrect registration number formats.
- Valid-looking LLPINs.
- Invalid LLPINs.
- Empty input.
- Input with extra spaces.
- Lowercase input.
- Duplicate entries.
- Mixed CIN and LLPIN entries.
- Very large input lists.
- Unexpected special characters.

Research and use verified examples wherever possible.

Do not mark random invented identifiers as confirmed registered companies.

I want automated tests for the validation functions, and I want to know how to run them.

If you discover a bug during testing, fix it and explain what was wrong.

8. Deployment

After the application is complete, guide me through deploying it publicly.

I need:

1. A GitHub repository.
2. All project source code pushed to GitHub.
3. A live website accessible without login.
4. A free hosting solution.
5. A working deployment link.

Explain every step for Windows 11.

Tell me exactly which software I need to install.

For example:

- Git.
- VS Code.
- Node.js, if required.
- Any other necessary dependencies.

Give me the official download links.

Explain:

- How to create the project folder.
- How to open it in VS Code.
- How to install dependencies.
- How to run the application locally.
- How to test it.
- How to create a GitHub repository.
- How to push the code.
- How to deploy it.
- How to verify that the live application works.

Don't assume that I already know all the commands.

9. README and project documentation

Create a professional README.md containing:

- Project overview.
- Features.
- Technology stack.
- Architecture.
- CIN format explanation.
- LLPIN format explanation.
- Validation methodology.
- Limitations.
- Installation instructions.
- Local execution instructions.
- Testing instructions.
- Deployment instructions.

Also include the research references used to understand the formats.

10. My AI-assisted development process

FileSure specifically wants to evaluate how I work with AI.

I want you to act like a development assistant, not an AI that blindly generates a huge amount of code.

For every important stage:

- Explain what you are going to build.
- Explain why you are choosing that approach.
- Generate the code.
- Tell me how to verify it.
- Identify possible mistakes or edge cases.
- Explain what I should understand before moving to the next stage.

If there is a better approach than your initial suggestion, explain the difference.

If you make an incorrect assumption, acknowledge it and correct it rather than hiding it.

Do not pretend that you have tested code or researched a source if you haven't actually done so.

I also want you to identify at least one genuine limitation or mistake in your initial implementation during the development and testing process, if one is found, and show me how to fix it. Don't manufacture a fake mistake just for presentation.

11. Final deliverables

I expect you to help me complete the entire project, including:

1. Complete working source code.
2. Professional frontend.
3. CIN validation engine.
4. LLPIN validation engine.
5. State and company type mappings.
6. CSV export functionality.
7. Automated tests.
8. README.md.
9. GitHub setup instructions.
10. Deployment instructions.
11. Final testing checklist.

Please provide the complete code for every required file, with the exact file paths.

If you have access to a coding environment, create the files directly and help me run the project. Otherwise, provide the files in manageable sections with clear instructions on where to save each one.

Don't omit important files or replace working code with pseudocode.

HOW I WANT US TO WORK

I have approximately three hours to complete this assignment, so please be efficient.

Don't spend too much time explaining basic concepts before building anything.

First, give me:

1. Your understanding of the assignment.
2. The researched CIN and LLPIN structure, with sources.
3. Your recommended technology stack and architecture.
4. The proposed project folder structure.
5. The development sequence.

After that, start implementing the project.

Work through the implementation in logical stages. After each stage, give me the exact commands to execute and what output I should expect.

Prioritise a fully working, accurate and professionally designed application over unnecessary extra features.

One more thing: I want to understand what I am submitting. Don't make the project so complicated that I cannot explain it in a live interview.

Let's build this properly, test it carefully and make it look like a real product rather than a basic assignment.

## Claude

I'll research the CIN and LLPIN formats first, then send you the plan and build the project here with tests.
Still researching. One important find: MCA opened new Registrar offices on 16 February 2026, and new CINs now carry codes such as **DC** and **MR**. A checker built on older lists would wrongly reject them. Plan and code come next.
**The plan** (I'm starting the build now; redirect me any time)

**Goal:** paste many CINs/LLPINs, get each one checked and decoded, with exact errors. It checks format only, never existence.

**CIN (21 characters):**

`L` `17110` `MH` `1973` `PLC` `019786`
listing · industry · state/RoC · year · type · registration

**LLPIN:** `AAA-1234` (3 letters, hyphen, 4 digits). It carries no state, year or type.

I've found no official MCA format specification, so the code lists come from exchange and government filings plus secondary sources. I'll label which is which.

**Stack:** plain HTML, CSS and JavaScript modules, Node's built-in tests, GitHub Pages. No backend, dependencies or build step, so it's easy to explain.

**Folders:** `js/data` (code lists), `js/core` (validation), `js/export`, `js/ui`, `tests`, `docs`.

**Order:** data → validators → tests → interface → docs → checks.
The tests caught a real bug of mine: a truncated CIN such as `L17110` was being treated as a bad LLPIN, so the error described the wrong format. Fixing it, then building the interface.
The CIN Checker is built and in `cin-checker.zip`. All 40 automated tests pass, and I checked it in Chrome at desktop and phone widths. It isn't deployed yet, and I haven't tried it on Windows or a real phone.

**What it does:** bulk checking with every error explained, faulty CIN parts highlighted, duplicate detection, filters, CSV download and copy.

**Worth knowing for your interview**

- **A real bug I made:** a cut-off CIN like `L17110` was reported as a bad LLPIN. A test caught it, and I fixed the check order.
- **A research find:** new Registrar offices opened on 16 February 2026. The checker accepts their new codes, though `ME`, `UW` and `WR` rest on secondary sources only.
- **Limits:** "valid" means correctly formed, not registered. I found no official MCA list of the codes.

**Run it on Windows**

1. Install [Node.js LTS](https://nodejs.org/), [Git](https://git-scm.com/download/win) and [VS Code](https://code.visualstudio.com/).
2. Extract the zip and open the folder containing `package.json` in VS Code.
3. In the terminal, run `node --test`. Expect `fail 0`.
4. Run `node scripts/serve.js`, then open `http://localhost:3000` and press **Load example**.

GitHub and hosting steps are in `docs/DEPLOYMENT.md`.

**Before you submit**

- Searching turned up other public repositories for this same assignment. I wrote this code fresh, but their summaries appeared in my research.
- FileSure wants to see how you work with AI, so be open that I wrote the first version. Add your own checks or changes to `docs/BUILD_NOTES.md`.

Reply with what step 3 prints, or any error. Then we'll deploy, and I can walk you through `cinValidator.js`, the file you're most likely to be asked about.