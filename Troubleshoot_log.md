Troubleshooting Log — Explore Alberta Trails

Issue	Fix & Evidence Link
Original script contains JavaScript errors or unsafe patterns.	Run the original script unchanged, inspect the browser console, and record the actual errors and fixes. Evidence: [website-working.png]
HTML document is missing language and SEO metadata.	Add lang="en", a descriptive page title, and appropriate metadata. Evidence: [html_metadata-fixed.png]
Viewport metadata is incorrectly formatted.	Correct the viewport tag to support responsive layouts. Evidence: [viewport-fixed.png]
CSS contains conflicting body margin rules.	Remove duplicate rules and keep one consistent body margin declaration. Evidence: [css-margin-fixed.png]
JavaScript uses an insecure HTTP request.	Replace HTTP with HTTPS and add appropriate error handling. Evidence: [Removed the insecure HTTP weather fetch from the original inline script in index.html.]
Form validation is insufficient.	Validate required fields and email input before processing submissions. Evidence: [form-validation-fixed.png]
Cookies are set without appropriate security attributes.	Use appropriate cookie security settings where supported; use HTTPS for Secure cookies. Evidence: [Removed insecure cookie-setting code from the original inline scripts. No cookies are set by the current script.js.]

JavaScript logs repeatedly without stopping.	Remove unnecessary interval logging or clear the interval when it is no longer needed. Evidence: [script-cleaned.png]

Mobile Responsive-test. Evidence: [mobile-responsive-test.png]

An outdated external library is loaded over HTTP.	Replace it with a maintained library version delivered securely over HTTPS, or remove it if unnecessary. Evidence: [Remove the outdated jquery library that was loaded over HTTP.]

Images may be unnecessarily large.	Compress images and use modern formats such as WebP where appropriate. Evidence: [The hero imag desktop.jpeg is 1196 x 1196 pixels and approximately 322.59 KB. Its file size is reasonable for web use.]

Embedded video may have unnecessary tracking.	Use the privacy-enhanced YouTube embed domain where appropriate and add a descriptive title. Evidence: [youtube-embed-evidance.png]

Note: Verify each issue against the original script and replace the placeholders with actual screenshot filenames before submission.