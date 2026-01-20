# Office Complaint App

A mobile application for managing office complaints with a React Native frontend and .NET backend.

## Project Structure

```
office-compain-app/
├── mobile/          # React Native Expo app
├── backend/         # .NET backend API
├── README.md
└── .gitignore
```

## Mobile App (React Native + Expo)

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup
```bash
cd mobile
npm install
```

### Development
```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

### Tech Stack
- React Native 0.81.5
- Expo SDK ~54.0
- TypeScript
- Expo Router for navigation
- React Navigation

## Backend (.NET)

### Prerequisites
- .NET SDK
- Visual Studio or VS Code

### Setup
```bash
cd backend
dotnet restore
```

### Development
```bash
dotnet run
```

## Features

- Submit office complaints
- Track complaint status
- User authentication
- Admin dashboard
- Push notifications

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.