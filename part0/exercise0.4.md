```mermaid

sequenceDiagram
    autonumber
    actor User
    participant UI as Client
    participant API as Server
    participant FS as File System

    User->>UI: Enter note into the form
    User->>UI: Click Save button

    UI->>API: POST https://studies.cs.helsinki.fi/exampleapp/new_note
    Note right of UI: { note: "what the User typed into the form field" }

    API->>FS: Append new note
    Note right of API: { content: req.body.note, date: new Date() }

    API-->>UI: Redirects to https://studies.cs.helsinki.fi/exampleapp/notes
    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/notes

    API-->>UI: HTML Document
    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/main.css

    API-->>UI: CSS styling rules to apply to the HTML Document
    UI->>API: GET https://studies.cs.helsinki.fi/exampleapp/main.js

    API-->>UI: Javascript file to run in the browser

    UI-->>User: Display all notes as a bullet list
 
```