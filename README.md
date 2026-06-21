# Focus Mode Website Blocker

Chrome extension designed to improve productivity by blocking distracting websites during focused work sessions.

## Features

- Focus Mode toggle
- Website blocking
- Real-time tab monitoring
- Persistent settings storage
- Lightweight and fast
- Manifest V3 support

## Blocked Websites

- Facebook
- Instagram
- TikTok

## Tech Stack

- JavaScript
- Chrome Extension APIs
- Service Workers
- Manifest V3

## Architecture

```
Popup UI
   ↓
Background Service Worker
   ↓
Chrome Tabs API
   ↓
Website Monitoring
   ↓
Block / Redirect Action
```

## Key Functionalities

### Focus Mode

Enable or disable website blocking with a single click.

### Background Monitoring

Continuously monitors browser tabs using Service Workers.

### Site Blocking

Detects and prevents access to configured distracting websites.

### Persistent Preferences

Stores user preferences locally.

## Learning Outcomes

- Chrome Extension Development
- Browser APIs
- Service Workers
- Event-driven Programming
- Manifest V3 Architecture

## Future Improvements

- Pomodoro Timer Integration
- Custom Website Lists
- Daily Productivity Analytics
- Sync Across Devices
- Focus Session Tracking
