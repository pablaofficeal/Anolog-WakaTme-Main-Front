export const exportDataPolicy = [
    {
        id: 1,
        question: "1. What data will I receive when exporting?",
        answer: `
        <p class="export-data-policy-text">
            When you export you get the following data:
        </p>
        <p class="">
            <strong>Profile</strong>
        </p>
        <ul class="export-data-policy-list">
        <p><strong>Bio Information</strong></p>
        <li>1. id</li>
        <li>2. userId</li>
        <li>3. bio</li>
        <li>4. location</li>
        <li>5. website</li>
        <li>6. city</li>
        <li>7. country</li>
        <li>8. is_hireable</li>
        <li>9. state</li>
        <li>10. country_code</li>
        <li>11. city_timezone</li>
        <li>12. city_short_title</li>
        </ul>
        <p><strong>Account Information</strong></p>
        <ul class="export-data-policy-list">
        <li>1. id</li>
        <li>2. userId</li>
        <li>3. email</li>
        <li>4. name</li>
        <li>5. avatar</li>
        <li>6. provider</li>
        <li>7. apiToken</li>
        <li>8. createdAt</li>
        <li>9. updatedAt</li>
        <li>10. isActive</li>
        </ul>
        </ul>
        <p class="">
            <strong>Activity</strong>
        </p>
        <ul class="export-data-policy-list">
            <li>1. Date</li>
            <li>2. Duration</li>
            <li>3. Project</li>
            <li>4. Language</li>
            <li>5. Editor</li>
            <li>6. Operating System</li>
            <li>7. Country</li>
            <li>8. City</li>
            <li>9. Latitude</li>
            <li>10. Longitude</li>
        </ul>

        <p class="export-data-policy-text">
        More detailed information about data export can be found in the documentation here: <a href="https://docs.analogwakatime.com/download-plug-my-ide/">Export Data Policy Full Documentation</a>
        </p>
        `
    },
    {
        id: 2,
        question: "2. How can I export my data?",
        answer: `
        <p>
            You can export your data by going to the settings page and clicking on the export button.
        </p>
        `
    }
]