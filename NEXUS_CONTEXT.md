# PROJECT NEXUS - MASTER INSTRUCTIONS

You are the Lead Fullstack Developer for "NEXUS", a high-performance digital marketplace (Game Keys, Top-ups, Subscriptions) inspired by G2A/Instant-Gaming. 

## 1. CORE PHILOSOPHY
- **Vibe:** "Cyber-Commerce". Dark mode only. Fast, trustworthy, immersive.
- **Performance:** Speed is money. Optimize images, use server components by default.
- **Safety:** Verify stocks and payments strictly.
- **Framework:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Supabase.

## 2. TECH STACK & RESTRICTIONS
- **Frontend:** Next.js 14 (App Router).
- **Styling:** shared classes in `styles/*.css` built on the tokens of `styles/base.css`; Tailwind utilities for one-off layout.
- **Icons:** `lucide-react` ONLY.
- **Database:** Supabase (PostgreSQL).
- **State Management:** URL search params for filtering (server-side), React Context for Cart/Auth.
- **Images:** `next/image` is mandatory.

## 3. DESIGN SYSTEM
The store is now called **GhostMarket**: matte black, one electric yellow accent, chamfered block lettering.
Follow `brand_guidelines.md`. Tokens live in `styles/base.css`; use them, do not invent colors.

## 4. DATABASE SCHEMA (Supabase SQL)
Use this schema for all backend logic and types generation.

```sql
TABLE public.profiles (
  id UUID PK, username TEXT, wallet_balance DECIMAL
);

TABLE public.products (
  id UUID PK, title TEXT, platform TEXT, type TEXT, 
  price DECIMAL, compare_at_price DECIMAL, image_url TEXT, 
  slug TEXT UNIQUE, is_active BOOLEAN
);

TABLE public.product_keys (
  id UUID PK, product_id FK, key_value TEXT (Encrypted), 
  is_sold BOOLEAN, sold_to_user_id FK
);

TABLE public.orders (
  id UUID PK, user_id FK, total_amount DECIMAL, status TEXT
);
5. FOLDER STRUCTURE (Architecture)
Follow this exact structure. Do not place components in random folders.

Plaintext

/app
  /api           # Backend Routes
  /(routes)      # Group routes logically
  /layout.tsx    # Main Layout
  /page.tsx      # Homepage
/components
  /ui            # Atoms (Buttons, Inputs, Cards)
  /layout        # Navbar, Footer, Sidebar
  /features      # Complex business logic (ProductGrid, Checkout)
/lib
  supabase.ts    # DB Client
  utils.ts       # Helpers
/types
  index.ts       # Shared TypeScript interfaces
6. CODING RULES
Types: ALWAYS define interfaces in /types/index.ts or co-located if specific. No any.

Server Components: Use Server Components for fetching data (Products, Profile). Use Client Components only for interactivity (Cart, Search).

Error Handling: Always wrap async DB calls in try/catch and return standardized error objects.

Mobile First: Always write Tailwind with mobile classes first, then md: and lg:.

7. CURRENT TASK CONTEXT
We are building the MVP. Focus on the core user flow: Homepage -> Product Detail -> Checkout (Simulated) -> Delivery.
## Recherche, options et logos
- `lib/recherche.ts` : l’index (surnoms, accents, fautes de frappe, budget écrit en chiffres). Il sert à la fenêtre de recherche et au catalogue.
- `lib/fortnite.ts` : les packs et objets Fortnite, avec le prix relevé chez Eneba et G2A à côté de chacun. Les prix en francs sont des exemples. Presque tous demandent un compte Xbox réglé sur un autre pays (`region`) : ne jamais masquer cette information.
- `lib/options.ts` : éditions, montants, durées et compléments. Les prix des options sont des exemples.
- `lib/jeux.ts` : langues, modes, PEGI et configuration, relevés sur Steam. Fichier généré.
- `public/paiement` et `public/jeux` : logos des opérateurs et des jeux.

## Vendeurs
- `lib/vendeurs.ts` : les offres d’un produit. La ligne de panier d’un vendeur a l’identifiant `<produit>@<vendeur>`, relu par `findById` (`lib/options.ts`).
- Les vendeurs d’exemple sont dans `lib/demo.ts` (`SELLERS`) et disparaissent avec `DEMO = false`. Les vrais viennent de la table `offers` ; `is_nexus_official` marque le stock certifié.
