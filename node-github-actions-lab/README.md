# Node.js GitHub Actions Lab

A small dependency-free Node.js application designed for practising Git, GitHub Actions, CI, build/test jobs, and runner behavior.

## Requirements

- Node.js 20 or later
- npm
- Git

## Run locally

```bash
npm install
npm test
npm run build
npm start
```

Open these endpoints after starting the server:

- http://localhost:3000/health
- http://localhost:3000/tasks

Stop the server with `Ctrl+C`.

## Project structure

```text
.
├── .github/workflows/
│   ├── ci-same-runner.yml
│   └── ci-different-runners.yml
├── scripts/build.js
├── src/
│   ├── app.js
│   └── server.js
├── test/
│   └── app.test.js
├── package.json
└── README.md
```

## GitHub Actions exercises

### Exercise 1: Same runner

The `ci-same-runner.yml` workflow has one job. Build and test are steps in that job, so they execute on the same runner machine and share its workspace.

### Exercise 2: Different runners

The `ci-different-runners.yml` workflow has two jobs: `build` and `test`. Each job gets its own hosted runner. They can run in parallel. The test job does not automatically receive files created by the build job.

### Exercise 3: Make jobs sequential

In `ci-different-runners.yml`, add this to the `test` job:

```yaml
needs: build
```

This makes the test job wait for the build job. It does not make the jobs use the same runner; each job still gets a separate runner.

### Exercise 4: Observe runner identity

Compare the output of `hostname` and `$RUNNER_NAME` in each job. Hosted runners are newly provisioned for jobs, so do not expect the same hostname across jobs.

### Exercise 5: Pass build output between jobs

To pass files from one job to another, use `actions/upload-artifact` in the build job and `actions/download-artifact` in the test or deploy job.

## Important concepts

- A **step** runs inside a job.
- Steps in one job execute sequentially on the same runner.
- Separate **jobs** run on separate runner instances by default.
- Jobs can run in parallel unless dependencies are specified with `needs`.
- A job's filesystem is not automatically shared with another job.
