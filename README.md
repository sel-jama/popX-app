# PopX onboarding

[Screen state and interaction model](#screen-state-and-interaction-model) · [Files, styling, and dependencies](#files-styling-and-dependencies) · [Serve and exercise the flow](#serve-and-exercise-the-flow)

![Welcome, sign in, registration, and account settings illustrated side by side](assets/onboarding-flow.png)

**Open [index.html](index.html) from a local checkout to try the prototype.** It runs in the browser with no build step.

From **Welcome**, choose **Create Account** to try registration, or **Already Registered?** to try signing in. Both forms advance to the example **Account Settings** screen. Form submission is simulated locally.

### Implementation notes

All four screens live in [one HTML document](index.html). [The browser script](server.js) tracks the current page and switches the active screen. [The stylesheet](style.css) defines the phone-sized layout, typography, and form controls.

## Screen state and interaction model

The app uses one integer, `currentPage`, with four valid values. `goToPage` bounds-checks navigation and delegates rendering to `showPage`. Rendering removes `active` from all screens, applies it to the selected screen, updates the page count, and synchronizes the clickable indicators.

Listeners are attached on `DOMContentLoaded`. Both form handlers call `preventDefault` and navigate to page four. Page content is static example data, and form submission does not persist an account or contact a server.

| Page | Entry point | Result |
| --- | --- | --- |
| 1 · Welcome | Initial load | Choose registration or sign-in |
| 2 · Sign-in | Existing-account button | Demo submit opens account settings |
| 3 · Registration | Create-account button | Demo submit opens account settings |
| 4 · Account | Either successful local form action | Show example profile |

## Files, styling, and dependencies

[server.js](server.js) is a client-side script loaded by the HTML page. There is no Node server or package installation. [index.html](index.html) provides all screens and semantic form controls. [style.css](style.css) defines the `375 × 812` phone container, page visibility, form fields, purple actions, and spacing. [utils/](utils/) contains local images, and the page loads Rubik from Google Fonts.

The fixed phone dimensions make this a focused onboarding prototype. Small viewports and zoomed text can exceed that frame and should be checked before using it in a production responsive layout.

## Serve and exercise the flow

Open `index.html` directly, or serve the root with Python 3 if preferred.

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Visit `http://127.0.0.1:8000`. Check both welcome actions, both form submissions, and the page indicators. Reloading returns the app to its initial screen. To validate the core interaction offline, the local scripts and images are sufficient, with a fallback font used when the external font cannot load.
