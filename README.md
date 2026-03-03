## Product Teardowns

A publication for deep-dive analyses of crypto products.

### Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- MDX (via next-mdx-remote)
- Framer Motion
- Vercel (hosting)

### Adding a New Teardown
1. Create a new MDX file at `content/{category}/{slug}.mdx`
2. Fill in the frontmatter (see `content/wallets/initia.mdx` for reference)
3. Write the teardown body using MDX components
4. The page will be automatically available at `/{category}/{slug}`

### Adding a New Category
1. Add the category to `src/lib/types.ts` (CategoryMeta type)
2. Add it to the `getCategories()` array in `src/lib/teardowns.ts`
3. Create `src/app/{category}/page.tsx` (copy `wallets/page.tsx` and adapt)
4. Create `src/app/{category}/[slug]/page.tsx` (copy `wallets/[slug]/page.tsx`)

### Running Locally
```bash
npm install
npm run dev
```

### Deploying
Push to `main` -> Vercel auto-deploys.

Or:
```bash
npx vercel --prod
```
