```mermaid

sequenceDiagram
    autonumber
    actor User
    participant UI as Client
    participant API as Server
    participant FS as File System

    Note right of UI: main.css and spa.js files are loaded
    User->>UI: Enter note into the form
    User->>UI: Click Save button

    UI->>API: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    Note right of UI: { content: "what the User typed into the form field", date: `${new Date()}` }

    API->>FS: Append new note
    Note right of API: { content: req.body.content, date: req.body.date }

    API-->>UI: Returns 201 Code
    Note left of API: { "message": "note created" }

    UI-->>UI: Adds the new note to the local state
    UI-->>User: Redraw the notes without calling Server 
```