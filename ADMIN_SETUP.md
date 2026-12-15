# Product database and administrator panel

The administrator panel is available at `/admin.html`. It manages the product database used by the store, product pages and the featured products on the home page.

## One-time setup

1. Create a free [Supabase](https://supabase.com/) project.
2. In **SQL Editor**, run `supabase/migrations/001_products.sql` from this repository.
3. In **Authentication → Users**, create the email/password account that will be used by the administrator.
4. Open `supabase-config.js` and replace `YOUR-PROJECT` and `YOUR-ANON-KEY` with values from **Project Settings → API**.
5. Deploy the changed `supabase-config.js` together with the website.
6. Open `/admin.html`, sign in and choose **Import current catalog** once. This transfers the current static assortment into the database.

## Product fields

Each record has Montenegrin and English names/descriptions, category, price, availability, product image, three technical documentation links and a **Show on home page** flag.

## Security

The browser uses only the Supabase anonymous key. The migration enables Row Level Security: anyone can read products and product images, while creating, editing and deleting requires an authenticated Supabase user. Do not place the Supabase service-role key in this repository or in the browser.
