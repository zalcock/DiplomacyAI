# DiplomacyAI

This is a Next.js application, "Conversational Starter for Diplomats," built with Firebase Studio.

## Overview

DiplomacyAI is a full-stack web application designed to assist diplomats in preparing for meetings and building rapport with new contacts. It scrapes public professional data, generates concise biographies, and recommends personalized, rapport-based talking points.

### Core Features

- **Modern Landing Page**: A responsive site with Home, Features, About, and Contact sections.
- **User Authentication**: Secure login via Google or Microsoft for verified users.
- **Diplomat Dashboard**: A central hub to manage contacts, view generated bios, and access talking points.
- **AI Bio Generator**: Creates short, natural biographies summarizing a contact's professional journey.
- **Rapport Engine**: Compares attributes between the diplomat and a contact to generate tailored talking points.
- **Light/Dark Mode**: Aesthetically pleasing and functional UI with a theme toggle.

## Getting Started

To get started, run the development server:

```bash
npm run dev
```

Then, open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

The main application logic is contained within the `/dashboard` route, which becomes accessible after "logging in" through the `/login` page.
