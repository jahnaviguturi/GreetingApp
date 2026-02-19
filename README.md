# Modern Greeting Application

A visually stunning, modern greeting web application that dynamically greets users with random background animations.

## Features
- **Dynamic Greeting**: Displays "Hello [Name]" instantly.
- **Random Animations**: Triggers one of three unique animations on each click:
    1. **Confetti Shower**: A classic celebration effect.
    2. **Party Popper**: A directed burst of confetti.
    3. **Glowing Burst**: A full-screen purple pulse effect.
- **Modern UI**: Glassmorphism design, gradients, and smooth transitions.
- **Offline Ready**: All dependencies are included locally.
- **Input Validation**: Shake animation on empty input.

## Project Structure
```
GreetingApp/
├── css/
│   └── style.css       # Modern styling with animations
├── js/
│   ├── animations.js   # Logic for Confetti, Popper, and Glow
│   ├── app.js          # Main application logic
│   └── confetti.js     # Canvas Confetti library (Minified)
├── tests/
│   └── test.html       # Automated browser-based tests
├── index.html          # Main application file
└── README.md           # Documentation
```

## How to Run
Since this is a static web application, you do not need Node.js or complex build tools.

### Option 1: Open Directly
Simply double-click `index.html` to open it in your default web browser.

### Option 2: Run a Local Server (Recommended)
If you have Python installed (which you do), run the following command in the project folder:
```bash
python -m http.server
```
Then open `http://localhost:8000` in your browser.

## Testing
To verify the application features, open `tests/test.html` in your browser. It will automatically run a suite of tests to verify:
- UI Elements presence.
- Greeting logic.
- Animation triggering.
- Input validation.

Pass/Fail results will be displayed on the screen.
