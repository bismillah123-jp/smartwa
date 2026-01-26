# Codebase Analysis

## Project Overview
This project is a WhatsApp bot named "smartchat-bot" that integrates with the Groq AI API. It uses `@whiskeysockets/baileys` for WhatsApp connectivity and supports loading context documents to enhance AI responses.

## Key Components

### 1. Entry Points
- **`index.js`**: The main application file. It handles:
    - WhatsApp connection (Baileys).
    - Session management (MultiFileAuthState).
    - Loading context files.
    - Listening for incoming messages.
- **`test.js`**: A CLI tool for testing the AI logic without connecting to WhatsApp. It allows interactive chatting with the bot in the terminal.

### 2. Configuration (`config.js`)
This file contains all necessary settings:
- `phoneNumber`: The WhatsApp number for the bot.
- `groqApiKey`: API key for Groq.
- `aiModel`: The model to use (e.g., `llama-3.1-8b-instant`).
- `aiSystemPrompt`: Defines the persona of the bot (currently set as a professional Realme sales assistant).
- `contextFolderPath`: Path to the folder containing context documents.

### 3. Core Logic (`lib/`)
- **`lib/ai.js`**: Wraps the Groq SDK. It constructs the prompt by combining the system prompt, loaded context (if any), and the user's message.
- **`lib/context-loader.js`**: Scans the `context/` folder and parses files. It supports:
    - PDF (`pdf-parse`)
    - TXT/MD
    - DOCX (`mammoth`)
    - JSON
    - CSV (`csv-parser`)
    - XLSX (`xlsx`)
- **`lib/message-handler.js`**: Receives messages from `index.js`, filters them (e.g., ignoring self-messages), and forwards them to the AI module. It also handles the 'ping' command.

## Findings & Observations

1.  **AI Persona**: The system prompt in `config.js` strongly enforces a "Realme sales professional" persona.
    > "Jawablah pertanyaan user dengan sopan, jelas, dan meyakinkan layaknya sales realme profesional..."

    This can lead to the bot refusing to answer general questions or questions about the context if they don't seem relevant to Realme products, as observed during testing.

2.  **Context Loading**: The bot successfully loads documents from the `context/` folder. The context is appended to the system prompt with a specific header:
    `=== KONTEKS DOKUMENTASI TERSEDIA ===`

3.  **Testing**: The `test.js` script is a useful utility for verifying the AI response generation and context loading without needing a WhatsApp connection.

4.  **Dependencies**: The project relies on standard Node.js libraries for document processing. The `package.json` scripts are set up for easy testing and development.
