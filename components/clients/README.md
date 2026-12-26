# Client Sub-Hosting Architecture

Every client's invitation website lives as an isolated React component folder inside `components/clients/`.

## How to Add a New Client Website

1. **Create a folder for the client** using their URL slug:
   ```
   components/clients/priya-arjun/index.tsx
   ```
2. **Build and export their full website component** (it can be as custom as you want — custom fonts, colors, RSVP form, countdown, schedule, gallery, music, maps, etc.):
   ```tsx
   export default function PriyaArjunWedding() {
     return <main>...</main>;
   }
   ```
3. **Register the client** in `components/clients/index.ts`:
   ```ts
   import PriyaArjunWedding from "./priya-arjun";

   // Add to CLIENT_SITES array:
   {
     slug: "priya-arjun",
     title: "Priya & Arjun — Wedding Invitation",
     hosts: "Priya & Arjun",
     category: "Wedding",
     date: "December 14, 2027",
     location: "Udaipur, Rajasthan",
     description: "Join us as we celebrate love by the lakes of Udaipur.",
     monogram: "P & A",
     featured: true, // set false to keep unlisted from the landing page
     preview: {
       background: "#231815",
       foreground: "#FAF4EA",
       accent: "#C9A36B",
       border: "rgba(201, 163, 107, 0.35)",
       label: "Royal Heritage",
     },
     Component: PriyaArjunWedding,
   }
   ```

4. **Done!** The website is automatically served at:
   ```
   /priya-arjun
   ```
   with automatic SEO metadata (`title`, `description`) and static prerendering via `generateStaticParams()`.
