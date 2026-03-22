# Restful Booker Playwright API Test Framework

A comprehensive, modular API testing framework built with Playwright for automated testing of the Restful Booker API. This framework provides enterprise-grade API testing with schema validation, intelligent test data generation, and detailed Allure reporting.

## Table of Contents

- [Introduction](#introduction)
- [Prerequisites](#prerequisites)
- [Project Initialization](#project-initialization)
- [Project Architecture](#project-architecture)
- [Running Tests](#running-tests)
- [Dependencies](#dependencies)
- [Troubleshooting](#troubleshooting)

---

## Introduction

This Restful Booker Playwright API Test Framework is a professionally structured, modular testing solution designed to automate API testing for the Restful Booker service. Built on Playwright's powerful API testing capabilities, it combines best practices in test automation with modern tooling for data validation, test report generation, and maintainability.

### What This Framework Provides

- **Modular Architecture**: Cleanly separated concerns between API handlers, utilities, schemas, and tests
- **Schema Validation**: Zod-based runtime validation for all API requests and responses
- **Dynamic Test Data**: Faker.js integration for generating realistic, randomized test data
- **Comprehensive Reporting**: Allure reports with detailed test steps, attachments, and failure analysis
- **Reusable Fixtures**: Pre-built test fixtures for common API setup and teardown operations
- **Type Safety**: Full TypeScript support with type definitions for all major dependencies
- **CI/CD Ready**: Configured for seamless integration with continuous integration pipelines
- **Extensible Design**: Easy to add new test suites, endpoints, and validation schemas

### Supported API Operations

- **Authentication**: Token creation and session management
- **Booking CRUD**: Create, Read, Update, and Delete operations for bookings
- **End-to-End Workflows**: Complete booking lifecycle scenarios

---

## Prerequisites

Before setting up this project, ensure your system meets the following requirements.

### System Requirements

- **Operating System**: Windows, macOS, or Linux
- **Memory**: Minimum 2GB RAM (4GB+ recommended)
- **Storage**: At least 500MB free disk space

### Required Software

| Tool | Version | Purpose | Installation |
|------|---------|---------|--------------|
| **Node.js** | v18 or higher | JavaScript runtime | [nodejs.org](https://nodejs.org/) |
| **npm** | v9 or higher | Package manager | Included with Node.js |
| **Git** | v2.0 or higher | Version control | [git-scm.com](https://git-scm.com/) |
| **Visual Studio Code** | Latest | Recommended IDE | [code.visualstudio.com](https://code.visualstudio.com/) |

### Optional Tools

- **Allure CLI** - For enhanced report generation
  ```bash
  npm install -g allure-commandline
  ```

### Network Requirements

- Access to https://restful-booker.herokuapp.com (the API being tested)
- Stable internet connection for npm package installation

### Verify Installation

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

---

## Project Initialization

Follow these steps to set up the project on your local machine.

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd "Restful Booker Playwright API Test"
```

### Step 2: Install Dependencies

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
- Others (see [Dependencies](#dependencies) section)

**Installation time**: 2-5 minutes depending on internet speed

### Step 3: Install Playwright Browsers

```bash
# Install browser binaries required by Playwright
npx playwright install
```

Downloads minimal browser binaries for API testing (~50MB).

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory with the following content:

```bash
# Create .env file (Windows PowerShell)
New-Item -Path ".env" -ItemType File

# Or use your preferred text editor and add:
```

**`.env` file content:**

```env
# API Server Configuration
BASE_URL=https://restful-booker.herokuapp.com

# CI/CD Environment Flag
CI=false
```

### Step 5: Verify Setup

```bash
# List installed packages
npm list

# View all available tests
npx playwright test --list
```

### Project Structure After Initialization

```
Restful Booker Playwright API Test/
├─ node_modules/                # Installed packages
├─ src/                          # Framework source code
│  ├─ api/                      # API client & endpoints
│  ├─ schemas/                  # Zod validation schemas
│  └─ utils/                    # Utilities & test data
├─ tests/                        # Test specifications
│  ├─ auth/                     # Authentication tests
│  ├─ bookings/                 # Booking CRUD tests
│  ├─ fixtures/                 # Test fixtures
│  └─ e2e-crud-operations.spec.ts
├─ playwright.config.ts         # Playwright configuration
├─ package.json                 # Project dependencies
├─ .env                         # Environment variables (created by you)
└─ README.md                    # This file
```

### Troubleshooting Initialization

| Issue | Solution |
|-------|----------|
| `npm: command not found` | Node.js not installed. Download from [nodejs.org](https://nodejs.org/) |
| Permission denied errors | Run with `sudo` or adjust folder permissions |
| `.env` file not found errors | Create `.env` in project root directory |
| `Playwright browsers not found` | Run `npx playwright install` |
| Large `node_modules` folder | Normal (150-200MB). Can be reinstalled anytime with `npm install` |

---

## Project Architecture

The framework follows a **layered, modular architecture** designed for scalability, maintainability, and clear separation of concerns.

### Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│         Test Specifications (tests/)                │
│  ├─ Auth Tests (createToken.spec.ts)               │
│  ├─ Booking CRUD Tests                             │
│  │   ├─ createBooking.spec.ts                      │
│  │   ├─ readBookings.spec.ts                       │
│  │   ├─ updateBooking.spec.ts                      │
│  │   └─ deleteBooking.spec.ts                      │
│  └─ E2E Tests (e2e-crud-operations.spec.ts)        │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│      Test Fixtures & Setup (fixtures/)             │
│  ├─ API Client setup                               │
│  ├─ Authentication context                         │
│  └─ Helper methods                                 │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│      API Layer (src/api/)                          │
│  ├─ requestHandler.ts                              │
│  │   ├─ HTTP request execution                     │
│  │   ├─ Header management                          │
│  │   └─ Token handling                             │
│  └─ endpoints.ts                                   │
│      ├─ Route definitions                          │
│      └─ API path constants                         │
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│   Validation & Utilities (src/schemas/, utils/)    │
│  ├─ Schemas (src/schemas/)                         │
│  │   ├─ auth.schema.ts                             │
│  │   ├─ booking.schema.ts                          │
│  │   └─ validateBookingRequest.ts                  │
│  └─ Utils (src/utils/)                             │
│      ├─ testDataGenerator.ts (Faker.js)            │
│      ├─ testData.ts (static fixtures)              │
│      └─ booking.json (sample data)                 │
└──────────────┬──────────────────────────────────────┘
               │
        ┌──────▼────────┐
        │  Playwright   │
        │  Test Core    │
        └────────────────┘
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

---

## Dependencies

The framework uses the following key packages:

```json
{
  "devDependencies": {
    "@faker-js/faker": "^10.3.0",   // Realistic test data generation
    "@playwright/test": "^1.58.2",  // Core testing framework
    "@types/node": "^25.5.0",       // Node.js type definitions
    "ajv": "^8.18.0",               // JSON schema validator
    "allure-playwright": "^3.6.0",  // Test reporting
    "dotenv": "^17.3.1",            // Environment configuration
    "zod": "^4.3.6"                 // Schema validation
  }
}
```

---

## Running Tests

### Run All Tests
```bash
npm test
# or
npx playwright test
```

### Run Specific Test Suite
```bash
# Authentication tests
npx playwright test tests/auth/

# Booking CRUD tests
npx playwright test tests/bookings/

# End-to-end tests
npx playwright test tests/e2e-crud-operations.spec.ts
```

### Run Tests with Options
```bash
# Interactive UI mode
npx playwright test --ui

# Debug mode (step through tests)
npx playwright test --debug

# Verbose output
npx playwright test --verbose

# Run by name pattern
npx playwright test -g "booking"

# Report generation
npx playwright test --reporter=html
npx playwright test --reporter=allure-playwright
```

### View Test Reports

```bash
# Playwright HTML Report
npx playwright show-report

# Allure Report (if installed globally)
allure serve allure-results
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Module not found errors | Run `npm install` |
| Network timeouts | Check API server is accessible at BASE_URL |
| Test failures | Check `.env` file has correct BASE_URL |
| Validation errors | Ensure test data matches schema definitions |
| Allure report empty | Run `npx playwright test` to generate results |

---

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Zod Schema Validation](https://zod.dev/)
- [Faker.js Data Generation](https://fakerjs.dev/)
- [Allure Report](https://docs.qameta.io/allure/)
- [Restful Booker API](https://restful-booker.herokuapp.com/)

---

## License

ISC

**Last Updated**: March 2026
