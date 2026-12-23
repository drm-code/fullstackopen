```mermaid

sequenceDiagram
    autonumber
    actor User
    participant UI as Client
    participant API as Server

    User->>UI: Goes to the SPA Page
    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/spa
    API-->>UI: HTML Document

    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    API-->>UI: CSS Style rules to apply to the HTML Document

    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    API-->>UI: Javascript code to run into the browser

    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    API-->>UI: Array of notes 

    UI-->>User: Display notes
```