# PopX onboarding

![Welcome, sign in, registration, and account settings illustrated side by side](assets/onboarding-flow.png)

**Open [index.html](index.html) from a local checkout to try the prototype.** It runs in the browser with no build step.

From **Welcome**, choose **Create Account** to try registration, or **Already Registered?** to try signing in. Both forms advance to the example **Account Settings** screen. Form submission is simulated locally.

### Implementation notes

All four screens live in [one HTML document](index.html). [The browser script](server.js) tracks the current page and switches the active screen. [The stylesheet](style.css) defines the phone-sized layout, typography, and form controls.
