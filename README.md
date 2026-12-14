RockPaperSnap
A Rock Paper Scissors mobile game built with React Native and Expo Router for the University of Kelaniya Mobile Application Development – Practical Tutorial 05.
Practical Overview
This practical focuses on interactive game development with Expo Router. The application demonstrates:
- Managing component state with React's useState hook.
- Implementing file-based tab navigation with Expo Router.
- Styling screens and components using React Native Flexbox and StyleSheet.
- Configuring the application's native splash screen.
- Running the application with Expo Go and preparing an Android APK with Expo Application Services (EAS).
Application Features
1. Play Game
The Play Game screen provides the Rock Paper Scissors game arena.
- The player chooses Rock, Paper, or Scissors.
- The computer randomly selects one of the three choices.
- The app compares both choices and displays the result: win, draw, or loss.
- A scoreboard tracks the player's wins, draws, and losses.
- The game can be reset to start a new score.
2. Rules
The Rules screen explains the classic game rules:
- Rock crushes Scissors.
- Scissors cut Paper.
- Paper covers Rock.
The game description explains that the computer randomly selects its weapon and the winner is decided using these rules.
3. Tab Navigation
Expo Router provides two bottom tabs:
- Play Game – opens the main game screen.
- Rules – opens the rules screen.
Technologies and Dependencies
- React Native
- Expo
- Expo Router
- TypeScript
- @expo/vector-icons
- React useState
Project Structure
This project uses the src/app directory for Expo Router routes.
RockPaperSnap/
├── assets/
│   └── images/
│       └── appIcon.png
├── src/
│   └── app/
│       ├── (tabs)/
│       │   ├── _layout.tsx
│       │   ├── index.tsx
│       │   └── rules.tsx
│       ├── _layout.tsx
│       └── index.tsx
├── Output_Screens/
├── app.json
├── package.json
└── README.md
src/app/index.tsx redirects to the tab group. The (tabs)/index.tsx file contains the Play Game screen, (tabs)/rules.tsx contains the Rules screen, and (tabs)/_layout.tsx configures the bottom tabs. The root _layout.tsx configures the stack layout.

The splash-screen image should be saved at assets/images/appIcon.png, as specified in the practical guide. If a different file location is used in app.json, update this structure description to match the actual project.
Installation and Running
1. Install Node.js and set up the Expo project.
2. Open the project folder in VS Code.
3. Install the required icon library:
   npx expo install @expo/vector-icons
4. Start the development server and clear the cache:
   npx expo start -c
5. Install Expo Go on a mobile device, connect the phone and computer to the same Wi-Fi network, and scan the QR code shown by Expo.
Android APK Build
To prepare a standalone Android APK using EAS:
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
Follow the prompts in the terminal. When the cloud build is complete, use the provided link or QR code to download and install the APK on an Android device.
Output Screenshots
Save screenshots of the completed application in the Output_Screens/ folder. The practical guide shows three output screens.

Add the screenshots to this folder and commit the folder to the GitHub repository before submission.
GitHub Submission
1. Create a GitHub repository named RockPaperSnap.
2. Add the project source files, README.md, and the Output_Screens/ folder.
3. Commit and push the project to GitHub.
4. Submit the repository link through eKel according to the practical instructions.
Learning Outcomes
After completing this practical, the project demonstrates the use of useState for interactive game state, Expo Router for file-based tab navigation, Flexbox for mobile UI styling, and Expo splash-screen configuration.