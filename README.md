# Restful Booker Playwright API Test Framework

A comprehensive, modular API testing framework built with Playwright for automated testing of the Restful Booker API. This framework provides enterprise-grade API testing with schema validation, intelligent test data generation, and detailed Allure reporting.

## Table of Contents

- [About the Project](#about-the-project)
- [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
- [Reports](#reports)
- [Project Architecture](#project-architecture)
- [Troubleshooting](#troubleshooting)

---

## About the Project

The Restful Booker Playwright API Test Framework is a professionally structured, modular testing solution designed to automate API testing for the Restful Booker service. Built on Playwright's powerful API testing capabilities, it combines best practices in test automation with modern tooling for data validation, test report generation, and maintainability.

### Key Features

- **Modular Architecture**: Cleanly separated concerns between API handlers, utilities, schemas, and tests
- **Schema Validation**: Zod-based runtime validation for all API requests and responses
- **Dynamic Test Data**: Faker.js integration for generating realistic, randomized test data
- **Comprehensive Reporting**: Allure and Playwright reports with detailed test steps, attachments, and failure analysis
- **Reusable Fixtures**: Pre-built test fixtures for common API setup and teardown operations
- **Type Safety**: Full TypeScript support with type definitions for all major dependencies
- **CI/CD Ready**: Configured for seamless integration with continuous integration pipelines (GitHub Actions)
- **Extensible Design**: Easy to add new test suites, endpoints, and validation schemas
- **Data-Driven Testing**: Execute comprehensive E2E scenarios with multiple test datasets

### Supported API Operations

- **Authentication**: Token creation and session management
- **E2E Booking Operations**: Complete booking lifecycle (Create → Read → Update → Delete)
- **Data-Driven Testing**: Execute full E2E scenarios with multiple test datasets from `testData.ts`

---

## Built With

The framework uses the following key technologies and dependencies:

| Technology | Version | Purpose |
|------------|---------|---------|
| **Playwright** | ^1.58.2 | API testing framework |
| **TypeScript** | ^5.x | Type-safe JavaScript |
| **Zod** | ^4.3.6 | Schema validation |
| **Faker.js** | ^10.3.0 | Test data generation |
| **Allure Reporter** | ^3.6.0 | Advanced test reporting |
| **dotenv** | ^17.3.1 | Environment configuration |
| **Node.js** | v18+ | JavaScript runtime |
| **npm** | v9+ | Package manager |

### Complete Dependencies

```json
{
  "devDependencies": {
    "@faker-js/faker": "^10.3.0",
    "@playwright/test": "^1.58.2",
    "@types/node": "^25.5.0",
    "ajv": "^8.18.0",
    "allure-playwright": "^3.6.0",
    "dotenv": "^17.3.1",
    "zod": "^4.3.6"
  }
}
```

---

## Getting Started

Follow this guide to set up the project on your local machine.

### Prerequisites

Before setting up this project, ensure your system meets the following requirements.

#### Required Software

| Tool | Version | Purpose | Installation |
|------|---------|---------|--------------|
| **Node.js** | v18 or higher | JavaScript runtime | [nodejs.org](https://nodejs.org/) |
| **npm** | v9 or higher | Package manager | Included with Node.js |
| **Git** | v2.0 or higher | Version control | [git-scm.com](https://git-scm.com/) |
| **Visual Studio Code** | Latest | Recommended IDE | [code.visualstudio.com](https://code.visualstudio.com/) |

#### Optional Tools

- **Allure CLI** - For enhanced report generation
  ```bash
  npm install -g allure-commandline
  ```

#### Verify Installation

Check that all prerequisites are installed correctly:

```bash
# Check Node.js version
node --version
# Expected: v18.x.x or higher

# Check npm version
npm --version
# Expected: v9.x.x or higher

# Check Git version
git --version
# Expected: git version 2.x.x or higher
```

### Installation

Follow these steps to set up the project on your local machine.

#### Step 1: Clone the Repository

```bash
# Clone the repository
git clone https://github.com/Sravani676/Restful-Booker-API-Playwright-Test.git

# Navigate to the project directory
cd "Restful Booker Playwright API Test"
```

#### Step 2: Install Dependencies

```bash
# Install all npm packages
npm install
```

This command installs all required packages:
- `@playwright/test` - Core testing framework
- `@faker-js/faker` - Test data generation
- `zod` - Schema validation
- `allure-playwright` - Test reporting
- `dotenv` - Environment configuration
- Others (see [Built With](#built-with) section)

#### Step 3: Install Playwright Browsers

```bash
# Install browser binaries required by Playwright
npx playwright install
```

Downloads minimal browser binaries for API testing (~50MB).

#### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory:

**`.env` file content:**

```env
# API Server Configuration
BASE_URL=https://restful-booker.herokuapp.com

# Authentication Credentials
USER=admin
PASSWORD=password123

# CI/CD Environment Flag (set to true in CI pipelines)
CI=false
```

**Important**: The `.env` file is used only for local development and is ignored in Git.

#### Step 5: Verify Setup

```bash
# List installed packages
npm list

# View all available tests
npx playwright test --list
```

#### Project Structure After Installation

```
Restful Booker Playwright API Test/
├─ node_modules/                # Installed packages
├─ src/                          # Framework source code
│  ├─ api/                      # API client & endpoints
│  ├─ schemas/                  # Zod validation schemas
│  └─ utils/                    # Utilities & test data
├─ tests/                        # Test specifications
│  ├─ auth/
│  │  └─ createToken.spec.ts    # Authentication token tests
│  ├─ bookings/
│  │  ├─ e2e-crud-operations.spec.ts              # Single test data E2E
│  │  └─ e2e-crud-operations-with-ddt.spec.ts    # Data-driven E2E tests
│  └─ fixtures/                 # Test fixtures
├─ playwright.config.ts         # Playwright configuration
├─ package.json                 # Project dependencies
├─ .env                         # Environment variables (created by you)
└─ README.md                    # This file
```

#### Installation Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm: command not found` | Node.js not installed. Download from [nodejs.org](https://nodejs.org/) |
| Permission denied errors | Run with `sudo` or adjust folder permissions |
| `.env` file not found errors | Create `.env` in project root directory with all required variables |
| `process.env.USER is undefined` | Ensure `USER` variable is set in `.env` file |
| `process.env.PASSWORD is undefined` | Ensure `PASSWORD` variable is set in `.env` file |
| `Playwright browsers not found` | Run `npx playwright install` |
| Large `node_modules` folder | Normal (150-200MB). Can be reinstalled anytime with `npm install` |

### Usage

#### Run All Tests

```bash
npm test
# or
npx playwright test
```

#### Run Specific Test Suites

```bash
# Authentication tests
npx playwright test tests/auth/

# End-to-end single dataset test
npx playwright test tests/bookings/e2e-crud-operations.spec.ts

# End-to-end data-driven tests (runs for each test case in validBookings)
npx playwright test tests/bookings/e2e-crud-operations-with-ddt.spec.ts

# All booking tests
npx playwright test tests/bookings/
```

#### Access Environment Variables in Tests

Environment variables are automatically available in all tests through `process.env`:

```typescript
// Example from e2e-crud-operations.spec.ts
const token = await apiClient.createToken(
  process.env.USER!,      // From .env or GitHub Actions
  process.env.PASSWORD!   // From .env or GitHub Actions
);
```

**Available Variables**:
- `process.env.BASE_URL` - API server URL
- `process.env.USER` - Authentication username
- `process.env.PASSWORD` - Authentication password
- `process.env.CI` - Boolean indicating CI/CD environment

#### Data-Driven Testing

When running `e2e-crud-operations-with-ddt.spec.ts`, the number of tests executed equals the number of datasets in `validBookings` array from `testData.ts`. Each dataset generates a complete E2E test case with separate reporting.

```typescript
// From e2e-crud-operations-with-ddt.spec.ts
// Iterates over each booking in validBookings array
for (const booking of validBookings) {
  test(`should create, read, update and delete booking for ${booking.firstname} ${booking.lastname}`, async ({ apiClient }) => {
    // Full CRUD operations execute for EACH booking dataset
  });
}
```

---

## Reports

### Playwright HTML Report

The default Playwright reporter generates a comprehensive HTML report with detailed test execution information.

#### View Playwright Report

```bash
# View the most recent test run report
npx playwright show-report

# Or manually navigate to: playwright-report/index.html
```

#### Report Contents

- Test execution timeline
- Pass/fail status for each test
- Test duration and performance metrics
- Playwright-generated screenshots and videos
- Detailed error messages and stack traces

### Allure Reports

Allure provides advanced test analytics with better visualization, trends, and detailed reporting capabilities.

#### Generate and View Allure Report

```bash
# After running tests (allure results are auto-generated)
allure serve allure-results
```

The command above:
1. Processes all test results in `allure-results/` directory
2. Generates HTML report
3. Opens report in default browser automatically

#### View Allure Report Manually

```bash
# Generate report to directory
allure generate allure-results -o allure-report --clean

# Serve the generated report
allure open allure-report
```

#### Allure Report Features

- **Test History**: View pass/fail trends over multiple test runs
- **Behavior**: Organize tests by features and user stories
- **Suites**: Group tests by test suite and file
- **Timeline**: Visualize test execution order and duration
- **Attachments**: View screenshots, logs, and custom attachments
- **Severity**: Filter tests by priority (blocker, critical, normal, minor, trivial)
- **Tags and Labels**: Advanced filtering by custom metadata
- **Flaky Tests**: Identify unreliable tests that sometimes pass/fail

#### Report Locations

After running tests:
- **Playwright Report**: `playwright-report/` directory
- **Allure Results**: `allure-results/` directory (raw data)
- **Generated Allure Report**: `allure-report/` directory (after running allure generate)

#### CI/CD Report Artifacts

In GitHub Actions, reports are automatically uploaded as artifacts after each test run:

1. **Playwright Report**
   - Available in: Actions → Run details → Artifacts → playwright-report
   
2. **Allure Results**
   - Available in: Actions → Run details → Artifacts → allure-results
   - Download and view locally with: `allure serve allure-results/`

#### GitHub Actions Workflow Configuration

The workflow is defined in `.github/workflows/playwright.yml` and includes:

- **Automatic Triggers**: Runs on push to `main`/`master` and all pull requests
- **Environment Setup**: Installs Node.js, dependencies, and Playwright browsers
- **Test Execution**: Runs full test suite with retry logic (2 retries on CI)
- **Report Handling**: Collects and uploads both Allure and Playwright reports

#### Environment Variables in GitHub Actions

To customize test execution in CI, configure these environment variables:

| Variable | Default | Purpose |
|----------|---------|---------|
| `CI` | `true` | Enables CI-specific behavior (retries, single worker) |
| `BASE_URL` | `https://restful-booker.herokuapp.com` | API endpoint URL |
| `USER` | `admin` | Authentication username |
| `PASSWORD` | `password123` | Authentication password |

#### Using GitHub Secrets (Recommended)

For sensitive credentials, use GitHub Secrets instead of hardcoding values:

1. **Navigate to Repository Settings**
   - Go to your GitHub repository
   - Settings → Secrets and variables → Actions

2. **Add Secrets**
   - **API_USER**: Your authentication username
   - **API_PASSWORD**: Your authentication password
   - **BASE_URL** (optional): Override default API URL

3. **Access in Workflow**
   
   The workflow automatically uses these secrets:
   ```yaml
   USER: ${{ secrets.API_USER || 'admin' }}
   PASSWORD: ${{ secrets.API_PASSWORD || 'password123' }}
   BASE_URL: ${{ secrets.BASE_URL || 'https://restful-booker.herokuapp.com' }}
   ```

#### Reports Troubleshooting

| Issue | Solution |
|-------|----------|
| `allure: command not found` | Install globally: `npm install -g allure-commandline` |
| No allure-results generated | Ensure `allure-playwright` is installed: `npm install --save-dev allure-playwright` |
| Report generation fails | Check that allure-results directory exists and contains .json files |
| No test reports in GitHub Actions | Check that test run completed; reports upload on both pass and fail |
| Old reports still showing | Delete `allure-report/` directory and regenerate: `allure generate allure-results -o allure-report --clean` |

---

## Project Architecture

The framework follows a **layered, modular architecture** designed for scalability, maintainability, and clear separation of concerns.

### Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│         Test Specifications (tests/)                │
│  ├─ Auth Tests (createToken.spec.ts)                │
│  └─ E2E Tests (Booking CRUD Operations)             │
│      ├─ e2e-crud-operations.spec.ts                 │
│      └─ e2e-crud-operations-with-ddt.spec.ts        │
│         (Data-Driven Testing with validBookings)    │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│      Test Fixtures & Setup (fixtures/)              │
│  ├─ API Client setup                                │
│  ├─ Authentication context                          │
│  └─ Helper methods                                  │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│      API Layer (src/api/)                           │
│  ├─ requestHandler.ts                               │
│  │   ├─ HTTP request execution                      │
│  │   ├─ Header management                           │
│  │   └─ Token handling                              │
│  └─ endpoints.ts                                    │
│      ├─ Route definitions                           │
│      └─ API path constants                          │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│   Validation & Utilities (src/schemas/, utils/)     │
│  ├─ Schemas (src/schemas/)                          │
│  │   ├─ auth.schema.ts                              │
│  │   ├─ booking.schema.ts                           │
│  │   └─ validateBookingRequest.ts                   │
│  └─ Utils (src/utils/)                              │
│      ├─ testDataGenerator.ts (Faker.js)             │
│      ├─ testData.ts (static fixtures)               │
│      └─ booking.json (sample data)                  │
└──────────────┬──────────────────────────────────────┘
               │
        ┌──────▼────────┐
        │  Playwright   │
        │  Test Core    │
        └───────────────┘
```

### Architecture Layers

#### 1. **Test Layer** (`tests/`)
The topmost layer containing test specifications:
- **Test Suites**: Organized by functionality (auth, bookings, e2e)
- **Test Methods**: Individual test cases using Playwright's `test()` function
- **Assertions**: Validation of API responses using Zod schemas

**Responsibilities**:
- Define test scenarios
- Call API methods through fixtures
- Validate responses
- Generate test reports

#### 2. **Fixtures Layer** (`tests/fixtures/`)
Provides reusable test setup and utilities:
- **API Client Initialization**: Pre-configured Playwright APIRequestContext
- **Authentication Context**: Token management and headers
- **Helper Methods**: Common operations (create, read, update, delete)
- **Cleanup**: Automatic resource cleanup after tests

**Responsibilities**:
- Provide ready-to-use API clients
- Manage authentication state
- Offer convenient helper methods
- Handle test lifecycle

#### 3. **API Layer** (`src/api/`)
Core HTTP request handling and endpoint definitions:

**requestHandler.ts**:
- Issues HTTP requests using Playwright
- Manages request/response lifecycle
- Handles headers and authentication
- Provides utility methods for common operations

**endpoints.ts**:
- Centralizes all API endpoint paths
- Defines route constants
- Eliminates hardcoded URLs in tests

**Responsibilities**:
- Execute HTTP operations
- Manage request configuration
- Handle response parsing
- Abstract low-level HTTP details

#### 4. **Validation & Utilities Layer** (`src/schemas/`, `src/utils/`)
Data validation and test utilities:

**Schemas** (`src/schemas/`):
- `auth.schema.ts` - Validates authentication requests/responses
- `booking.schema.ts` - Validates booking data structure
- `validateBookingRequest.ts` - Custom validation logic

**Utils** (`src/utils/`):
- `testDataGenerator.ts` - Generates random realistic data using Faker.js
- `testData.ts` - Static test data fixtures
- `booking.json` - Sample booking payloads

**Responsibilities**:
- Validate all API requests and responses
- Generate realistic test data
- Provide reusable data fixtures
- Enforce data consistency

### Key Design Principles

1. **Separation of Concerns**: Each layer handles a specific responsibility
2. **DRY (Don't Repeat Yourself)**: Common operations centralized in layers
3. **Dependency Injection**: Tests receive dependencies through fixtures
4. **Type Safety**: TypeScript ensures compile-time safety
5. **Reusability**: Utilities and schemas used across multiple tests
6. **Scalability**: New test suites added without modifying existing layers
7. **Maintainability**: Changes to endpoints or request logic in one place

### Data Flow

```
1. Test specifies operation
         ↓
2. Test calls fixture method
         ↓
3. Fixture resolves to API handler
         ↓
4. RequestHandler executes HTTP request
         ↓
5. Response returned to test
         ↓
6. Test validates response with Zod schema
         ↓
7. Results reported to Allure
```

### Component Responsibilities Matrix

| Component | Purpose | Dependencies |
|-----------|---------|--------------|
| **Tests** | Define test scenarios | Fixtures, Playwright |
| **Fixtures** | Provide reusable setup | API handlers |
| **RequestHandler** | Execute HTTP requests | Playwright API |
| **Endpoints** | Define routes | None |
| **Schemas** | Validate data | Zod |
| **Utils** | Generate/store test data | Faker.js |

### Data-Driven Testing (DDT)

The framework uses **Data-Driven Testing** to execute comprehensive E2E scenarios with multiple datasets, reducing code duplication and increasing test coverage.

#### How It Works

**File**: `tests/bookings/e2e-crud-operations-with-ddt.spec.ts`

```typescript
// Iterates over each booking in validBookings array
for (const booking of validBookings) {
  test(`should create, read, update and delete booking for ${booking.firstname} ${booking.lastname}`, async ({ apiClient }) => {
    // Full CRUD operations execute for EACH booking dataset
    // Test steps:
    // 1. Create booking
    // 2. Get booking details
    // 3. Update booking
    // 4. Verify updates
    // 5. Delete booking
  });
}
```

#### Benefits

- **Reduced Code Duplication**: CRUD operations written once, executed multiple times with different data
- **Increased Coverage**: Each test dataset in `validBookings` creates a complete test case
- **Easy to Maintain**: Add new test data to `testData.ts` → automatically generates new test cases
- **Better Reporting**: Allure shows separate test results for each dataset with clear parametrization

#### Test Data Source

Test data comes from `src/utils/testData.ts`:

```javascript
export const validBookings = [
  {
    firstname: "John",
    lastname: "Doe",
    totalprice: 500,
    depositpaid: true,
    bookingdates: { checkin: "2024-03-01", checkout: "2024-03-05" },
  },
  // Additional test datasets...
];
```

Each booking object automatically creates a separate parametrized test case in the test output.

#### Test Execution Examples

```bash
# Run all data-driven tests (one per dataset in validBookings)
npx playwright test tests/bookings/e2e-crud-operations-with-ddt.spec.ts

# Run with verbose output to see each dataset
npx playwright test tests/bookings/e2e-crud-operations-with-ddt.spec.ts --verbose
```

---
## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Zod Schema Validation](https://zod.dev/)
- [Faker.js Data Generation](https://fakerjs.dev/)
- [Allure Report](https://docs.qameta.io/allure/)
- [Restful Booker API](https://restful-booker.herokuapp.com/)
