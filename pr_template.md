# Bidipta Roy's Submission
**Date**: 4/19/2026

**Email**: bidiptar@bu.edu

**Class Year**: 2027

**Favorite F1 Team**: Redbull

## Core Requirements
Please check off which features you have implemented:
- [✓] Built as a Single Page Application (SPA) without needing browser reloads.
- [✓] An interesting and beautiful frontend design with a catchy title, apt description, and cool fonts/colors that looks good on any screen size.
- [✓] Successfully fetches and renders data from an external F1 API (e.g., Ergast, OpenF1).
- [✓] Displays F1 data in a table that is capped at 20 rows per page.
- [✓] Table includes functional Next/Previous arrows to navigate the dataset.
- [✓] Includes a search bar that filters the dataset based on simple text input.
- [✓] Includes at least one chart or graph (using Chart.js, Recharts, D3, etc.) that visualizes the pulled data.
- [✓] Features an animated background and smooth transitions/animations for UI elements.
- [✓] Deployed the application using free deployment tools.

## Extra Features (Optional)
- [✓] Allows the user to change the number of rows displayed at once (e.g., 10, 20, 50).
- [✓] Includes "Jump to Beginning" and "Jump to End" pagination arrows.
- [✓] Supports Regex (Regular Expressions) in the search bar.
- [✓] Includes a custom UI for Boolean search logic (e.g., AND/OR dropdowns or toggles).

## Screen Recording 
**Vercel Link**: https://f1-red-bull-dashboard.vercel.app/ 
//will only work on BU guest or mobile hotspot. ran into errors when using eduroam
**Screen recording link**: https://drive.google.com/file/d/1F-5ZWezNXrfEupiB2fRMiqnp7MpZdupW/view?usp=sharing

## Written Portion
1. **How did the project go? What parts of it did you most enjoy / find yourself good at?**

The project went well. I enjoyed most styling the web app with styled componenets since I had experience with that before. Honestly overall, the project went better than I expected, though not without its challenges. I started out planning to use a Node.js backend with Express, but pivoted to Next.js because the built-in API routes meant I didn't need a separate backend server (it simplified deployment a lot). The biggest time sink tho ended up being the API integration. I first tried the Ergast API from the assignment, then OpenF1, and kept getting 404 errors. It turned out Ergast is being deprecated, and I eventually found the Jolpica F1 API, which is the Ergast-compatible successor. That debugging process taught me a lot about reading API documentation and not blindly trusting URLs from older tutorials.

2. **Was this technical assessment what you expected? If you had another two weeks to work on it, what would you add or change?**

I would add authentication like NextAuth (currently learning that in class right now) and a team selector so that you can choose any team other than just red bull. The assessment in totality was not what I expected however since I do not, nor will I ever, have an interest in F1 racing. 
