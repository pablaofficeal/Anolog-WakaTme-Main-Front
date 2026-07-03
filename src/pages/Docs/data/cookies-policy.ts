export const cookiesPolicy = [
    {
        id: 1,
        question: "1. Our Telemetry & Cookie Usage Process",
        answer: `
            <p>We collect only minimal, necessary telemetry data through first-party cookie files to improve our service quality and track platform performance. Our telemetry system operates entirely on our own infrastructure, we never share your data with third-party advertisers or marketing networks.</p>
            <h3>How the collection works:</h3>
            <ul class="cookies-list">
                <li>When you first visit our website, our system generates unique anonymous identifiers stored in cookies to track your session and device</li>
                <li>We track basic interactions like page navigation, button clicks, and session duration to understand how users engage with our platform</li>
                <li>Heartbeat signals are sent every 5 seconds while the tab is active to track real-time usage and detect technical issues</li>
                <li>All collected data is anonymized and only used internally to fix bugs, improve UX, and develop new features</li>
            </ul>
        `
    },
    {
        id: 2,
        question: "2. Strictly Necessary Cookies",
        answer: `
            <p>These cookies are essential for the website to function properly and cannot be turned off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as logging in or filling in forms.</p>
            <ul class="cookies-list">
                <li><strong>auth_token</strong> — Authentication token that maintains your logged-in session, stored for 7 days</li>
                <li><strong>user</strong> — JSON object with basic profile data to display your account information, stored for 7 days</li>
            </ul>
            <p>If you disable these cookies, some parts of the site will not work properly, including login to your account and access to dashboard features.</p>
        `
    },
    {
        id: 3,
        question: "3. Telemetry Cookie Details",
        answer: `
            <p>We use three first-party cookies to power our internal telemetry system, all of which are stored only on our domain and never shared with third parties:</p>
            <ul class="cookies-list">
                <li><strong>Hyjtiejfbgh_id</strong> — Unique anonymous user identifier, stored for 2 years to track returning visitors</li>
                <li><strong>Hyjtiejfbgh_session_id</strong> — Current browsing session identifier, automatically deleted when you close your browser</li>
                <li><strong>Hyjtiejfbgh_device_id</strong> — Unique device identifier, stored for 5 years to understand device-specific usage patterns</li>
            </ul>
        `
    },
    {
        id: 4,
        question: "4. Third-Party Services Cookies",
        answer: `
            <p>We work with trusted third-party service providers that may set their own necessary cookies to enable platform features:</p>
            <ul class="cookies-list">
                <li><strong>Cloudflare Turnstile</strong> — Bot protection and spam prevention during authentication, sets minimal cookies to verify legitimate human users</li>
                <li><strong>Stripe</strong> — Secure payment processing for subscriptions, Stripe's own security cookies are only set when you access payment pages</li>
                <li><strong>OAuth Providers (Google, GitHub, Telegram)</strong> — Social login integrations, these platforms may set temporary cookies during the authentication flow</li>
            </ul>
            <p>We never use advertising, marketing, or cross-site tracking cookies of any kind.</p>
        `
    },
    {
        id: 5,
        question: "5. Managing Your Cookie Settings",
        answer: `
            <p>You can control and/or delete cookies as you wish through your browser's settings:</p>
            <ul class="cookies-list">
                <li>Delete all existing cookies from your browser at any time</li>
                <li>Configure your browser to block specific or all cookies from being stored</li>
                <li>Set your browser to notify you when a website attempts to set a cookie</li>
            </ul>
            <p>Please note that disabling essential cookies will prevent you from logging into your account and using core platform features.</p>
        `
    },
    {
        id: 6,
        question: "6. Policy Updates",
        answer: `
            <p>We may update this Cookie Policy from time to time to reflect changes in our practices or legal requirements. Any changes will be posted on this page, so please check back periodically to stay informed.</p>
        `
    }
]