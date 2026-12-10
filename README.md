# PopX

> HTML · CSS · Vanilla JavaScript

A mobile onboarding prototype that takes a visitor from a welcome screen to account settings. It runs directly in the browser.

![Onboarding flow. Two entry points lead to the same account screen.](docs/project-diagram.svg)

## Walk through the screens

![Illustrated PopX flow from welcome and sign-in to registration and account settings](assets/onboarding-flow.png)

| Screen | What you can do |
| --- | --- |
| Welcome | Choose to create an account or sign in |
| Sign in | Fill in the demo form and continue |
| Create account | Try the registration form |
| Account settings | View the example profile |

## Try it locally

Open [`index.html`](index.html) from a local copy in your browser. The forms simulate the flow in the browser and lead to the account settings screen. Authentication and account storage are outside the scope of this prototype.

## How it’s built

- [`index.html`](index.html) defines the four screens.
- [`style.css`](style.css) defines the phone-sized layout and visual styling.
- [`server.js`](server.js) is the browser script that handles navigation and form submissions.
