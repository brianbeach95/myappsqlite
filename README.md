# Assignment 9 – Offline Storage with SQLite

## Overview

This React Native mobile application was developed for ACS-5413 Mobile Development at the University of Oklahoma. The purpose of this assignment is to demonstrate offline data storage using SQLite and implement the four fundamental CRUD operations (Create, Read, Update, and Delete).

The application allows users to create, view, edit, and delete user records without requiring an internet connection. All records are stored locally on the device and persist between application sessions.

## Features

- **Create:** Add new user records containing a name and email address.
- **Read:** Retrieve and display existing records from SQLite.
- **Update:** Modify existing user records.
- **Delete:** Permanently remove records from the database.
- **Delete Confirmation:** Prevent accidental deletion through a confirmation prompt.
- **Offline Storage:** Store and retrieve data locally without an internet connection.
- **Data Persistence:** Retain saved records between application sessions.
- **UI Styling:** University of Oklahoma crimson and cream color scheme.

## Technologies Used

- React Native
- Expo
- Expo Router
- Expo SQLite
- TypeScript
- Android Studio

## Database Structure

The application uses a local SQLite database named `test.db` containing a `users` table.

| Column | Data Type | Description                   |
| ------ | --------- | ----------------------------- |
| id     | INTEGER   | Auto-incrementing primary key |
| name   | TEXT      | User's name                   |
| email  | TEXT      | User's email address          |
| image  | TEXT      | Reserved for image data       |

## Application Structure

- `app/_layout.tsx` – Initializes the SQLite database and provides database access throughout the application.
- `app/(tabs)/_layout.tsx` – Configures tab navigation and navigation styling.
- `app/(tabs)/index.tsx` – Displays user records and handles deletion.
- `app/(tabs)/settings.tsx` – Settings screen.
- `app/modal.tsx` – Handles creating and updating user records.
- `app/+not-found.tsx` – Handles invalid navigation routes.

## Installation and Running

1. Clone the repository.
2. Install the required dependencies using `npm install`.
3. Start the application using `npx expo start`.
4. Press `a` to launch the application on an Android emulator or open the application on a compatible physical device.

## UI Styling

The application incorporates the University of Oklahoma color scheme:

- Crimson: `#841617`
- Cream: `#FDF9D8`

These colors are applied throughout the application, including navigation, headers, buttons, backgrounds, and input fields.
