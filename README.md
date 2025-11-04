# 🧮 React Native Calculator App

A beautiful, fully functional calculator app built with React Native and Expo. Features an iOS-inspired design with a clean, modern interface.

![Expo Version](https://img.shields.io/badge/Expo-54.0.22-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.81.5-green.svg)
![React](https://img.shields.io/badge/React-19.1.0-blue.svg)

## ✨ Features

- ✅ **Basic Operations**: Addition, Subtraction, Multiplication, Division
- ✅ **Advanced Functions**:
  - Clear (C) - Reset calculator
  - Toggle Sign (±) - Switch between positive/negative
  - Percentage (%) - Convert to percentage
  - Decimal Point - Support for decimal numbers
- ✅ **Beautiful UI**: iOS-style design with dark theme
- ✅ **Responsive**: Smooth animations and touch interactions
- ✅ **Real-time Calculation**: Instant results as you type

## 📱 Screenshots

The calculator features:
- Large, easy-to-read display
- Color-coded buttons (numbers, operators, functions)
- Intuitive button layout matching iOS calculator

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. **Clone the repository** (or navigate to the project folder):
   ```bash
   cd calculator-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Run on your device**:
   - Scan the QR code with Expo Go (Android)
   - Scan the QR code with Camera app (iOS)

### Alternative Run Commands

```bash
npm run android   # Run on Android emulator
npm run ios       # Run on iOS simulator (macOS only)
npm run web       # Run in web browser
```

## 🛠️ Built With

- **[Expo](https://expo.dev/)** - Framework and platform for universal React applications
- **[React Native](https://reactnative.dev/)** - Framework for building native apps using React
- **[React](https://react.dev/)** - JavaScript library for building user interfaces

## 📁 Project Structure

```
calculator-app/
├── App.js              # Main calculator component with logic
├── app.json            # Expo configuration
├── package.json        # Dependencies and scripts
├── assets/             # Images and assets
└── index.js            # Entry point
```

## 🎮 How to Use

1. **Numbers (0-9)**: Tap to enter numbers
2. **Operations (+, -, ×, ÷)**: Tap to select operation
3. **Equals (=)**: Calculate result
4. **Clear (C)**: Reset calculator to 0
5. **Toggle Sign (±)**: Switch between positive and negative
6. **Percentage (%)**: Convert current number to percentage
7. **Decimal (.)**: Add decimal point

## 🎨 Customization

### Color Scheme

The app uses the following color palette:
- **Background**: `#000` (Black)
- **Display Text**: `#fff` (White)
- **Number Buttons**: `#333` (Dark Gray)
- **Function Buttons**: `#A5A5A5` (Light Gray)
- **Operator Buttons**: `#FF9500` (Orange)

You can customize these colors in the `styles` object in `App.js`.

### Button Layout

The calculator uses a 4x5 grid layout. Modify the button arrangement in the JSX to customize the layout.

## 📝 Code Overview

### Key Components

- **State Management**: Uses React hooks (`useState`) for managing calculator state
- **Display**: Shows current number or calculation result
- **Button Component**: Reusable component for all calculator buttons
- **Operations Logic**: Handles mathematical operations and state updates

### Main Functions

- `handleNumberPress()`: Processes number input
- `handleOperationPress()`: Handles operator selection
- `performOperation()`: Executes calculations
- `handleEquals()`: Computes final result
- `handleClear()`: Resets calculator state
- `handleDecimal()`: Manages decimal point input
- `handlePercentage()`: Converts to percentage
- `handleToggleSign()`: Toggles positive/negative

## 🐛 Known Issues

None at the moment. If you find any bugs, please report them!

## 🔮 Future Enhancements

- [ ] Scientific calculator mode
- [ ] Calculation history
- [ ] Theme customization
- [ ] Landscape mode support
- [ ] Haptic feedback
- [ ] Sound effects
- [ ] Memory functions (M+, M-, MR, MC)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👨‍💻 Author

Built with ❤️ using Expo and React Native

## 🙏 Acknowledgments

- Inspired by the iOS Calculator app
- Built with Expo's excellent documentation and tools
- React Native community for the amazing ecosystem

---

**Happy Calculating! 🧮✨**
