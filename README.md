# Krishna Reddy portfolio
React + Vite. Requires Node.js 20.19+ or 22.12+ recommended.

## Run locally
```
npm install
npm run dev
```
Open the local URL printed in the terminal. Run `npm run build` before deployment.

## Personalize
Edit `src/data.js`: add your photo to `public/` and set `photo` to `/your-photo.jpg`; add public Google Drive resume URL to `resumeDrive`; fill each project's `github` and `demo` URLs. Replace illustrative SVG covers with actual screenshots when available. Verify Fitness Management System and CineScope details before publishing. Replace `public/resume.pdf` when your resume changes. The current PDF is your uploaded resume and contains your contact details; publishing makes them public.

GitHub stats use the public API and show public repositories, stars and followers; contribution calendar uses react-github-calendar. API rate limits can affect display. Contact form opens an email draft, not a backend submission.

## Git and Vercel (later)
Create an empty GitHub repository, then run:
```
git init
git add .
git commit -m "Build personal portfolio"
git branch -M main
git remote add origin https://github.com/PNKrishnaReddy/krishna-portfolio.git
git push -u origin main
```
Import the repository in Vercel, select Vite, build command `npm run build`, output `dist`. Choose an available professional project name. Test links and phone/tablet/laptop layouts after deployment.

Profile photo: the supplied Google Drive file is configured as a thumbnail URL in src/data.js. It must be publicly accessible. For reliable deployment, download the original image to public/profile.jpg and set photo:'/profile.jpg'. The hero falls back to initials if the remote image fails.

## Skills layout
Tech skills exclude Node.js and Express. AI libraries, generative AI tools and concepts are separate. Technology icons use react-icons with fallback symbols for newer brands.
