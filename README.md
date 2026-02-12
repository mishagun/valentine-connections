# Valentine's Day Connections Game

A personalized NYT Connections-style game with pictures for Valentine's Day.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

## Building for Production

```bash
npm run build
npm run preview
```

The production files will be in the `dist/` folder.

## Deployment

Deploy the `dist/` folder to any static hosting service:
- **Netlify**: Drag and drop the `dist/` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Push `dist/` to `gh-pages` branch

## Replacing Placeholder Images

Replace the placeholder images in `public/images/placeholders/` with your own photos:

- `cat_1.svg` through `cat_4.svg` - Cat photos (yellow category)
- `chill_1.svg` through `chill_4.svg` - Chilling together photos (green category)
- `travel_1.svg` through `travel_4.svg` - Travel photos (blue category)
- `sport_1.svg` through `sport_4.svg` - Sports photos (purple category)

Supported formats: `.jpg`, `.png`, `.svg`, `.webp`

Keep the same filenames or update the paths in `src/config/gameConfig.ts`.

## Customizing Content

Edit `src/config/gameConfig.ts` to:
- Change category names
- Update win messages
- Switch between pictures and text items
- Modify item IDs and paths

## Game Rules

- Select 4 items that belong to the same category
- You have 4 mistakes allowed
- "One away" means you have 3 correct items selected
- Complete all 4 categories to win

## Tech Stack

- React 18 + TypeScript
- Vite for fast development and building
- CSS Modules for styling
- Optimized for iPhone 16 (393px) and Pixel 8 (412px)
