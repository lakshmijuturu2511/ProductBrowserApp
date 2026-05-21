# Product Browser App
A React Native mobile application that displays products from a public API with search, infinite scrolling, favorites, and persistent local storage.
---
# Features
- Product listing from public API
- Product details screen
- Search functionality
- Infinite scrolling / pagination
- Add & remove favorites
- Redux state management
- Local data persistence using AsyncStorage
- Pull to refresh
- App lifecycle handling
- React Navigation between screens
---
# Tech Stack
- React Native CLI
- TypeScript
- Redux Toolkit
- React Redux
- Redux Persist
- AsyncStorage
- Axios
- React Navigation
---
# Project Structure
```bash
src/
 ├── screens/
 ├── redux/
 ├── services/
 ├── navigation/
 └── components/

⸻

API Used

https://dummyjson.com/products

⸻

How to Run the Project

Install dependencies

npm install

Start Metro Server

npx react-native start

Run Android

npx react-native run-android

Run iOS

npx react-native run-ios

⸻

Key Technical Decisions

* Used Redux Toolkit for centralized state management
* Used Redux Persist with AsyncStorage for local data persistence
* Implemented pagination using API limit and skip parameters
* Used FlatList for optimized large list rendering
* Used functional components and React Hooks throughout the project
* Added lifecycle tracking using AppState

⸻

Performance Optimizations

* FlatList for efficient rendering
* Infinite scrolling to avoid loading all products at once
* Search filtering on displayed data
* Local persistence to reduce unnecessary reloads

⸻

Improvements With More Time

* Better UI/UX improvements
* Category filtering
* Product sorting
* Dark mode support
* Unit testing
* Offline mode support
* Better error handling and retry logic
* Loading skeletons and animations

⸻

Author

Lakshmi Juturu
