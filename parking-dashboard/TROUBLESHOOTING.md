# 🔧 Troubleshooting Guide - Parking Dashboard

## Common Issues and Solutions

### 1. WebSocket Connection Errors

#### Error Message:
```
WebSocket connection to 'ws://localhost:5173/' failed: 
Error during WebSocket handshake: Unexpected response code: 400
```

#### Cause:
This error occurs when:
- Multiple dev servers are running simultaneously
- Old WebSocket connections are still active
- Vite's HMR (Hot Module Reload) can't establish connection

#### Solution:
```bash
# Stop all dev servers
cd parking-dashboard
pkill -f "vite dev"

# Clear the cache
rm -rf .svelte-kit .vite node_modules/.vite

# Restart the server
bun run dev --host
```

#### Prevention:
- Always stop the dev server before starting a new one
- Use `Ctrl+C` to properly stop the server
- Avoid running multiple `bun run dev` commands

---

### 2. `__SVELTEKIT_PAYLOAD__` Error

#### Error Message:
```
Uncaught (in promise) ReferenceError: __SVELTEKIT_PAYLOAD__ is not defined
```

#### Cause:
This is a SvelteKit hydration error that happens when:
- Build cache is corrupted
- Server-side rendering doesn't match client-side
- Components have SSR-incompatible code

#### Solution:
```bash
# Clear all caches
rm -rf .svelte-kit .vite node_modules/.vite

# Restart dev server
bun run dev
```

#### If Issue Persists:
Check for:
- Browser-only code (like `window`) without proper guards
- Incorrect use of Svelte 5 runes
- Mismatched server/client state

---

### 3. Port Already in Use

#### Error Message:
```
Error: Port 5173 is already in use
```

#### Solution:
```bash
# Find process using port 5173
lsof -ti:5173

# Kill the process
lsof -ti:5173 | xargs kill -9

# Or use custom port
bun run dev -- --port 3000
```

---

### 4. Tailwind CSS Not Working

#### Symptoms:
- Styles not applying
- Sidebar looks broken
- Colors missing

#### Solution:
```bash
# Ensure Tailwind v3 is installed (not v4)
bun remove tailwindcss
bun add -D tailwindcss@3 @tailwindcss/forms

# Clear cache and restart
rm -rf .svelte-kit .vite
bun run dev
```

#### Verify:
Check `package.json` shows `tailwindcss: "^3.x.x"`

---

### 5. Database Errors

#### Error: "Database file not found"

**Solution:**
```bash
# Run seed script
bun run src/lib/server/db/seed.ts

# Verify database
bun verify-db.ts
```

#### Error: "Cannot find module 'bun:sqlite'"

**Cause:** TypeScript type checking (safe to ignore)

**Solution (optional):**
```bash
# Install Node types
bun add -D @types/node @types/bun

# Update tsconfig.json
{
  "compilerOptions": {
    "types": ["@types/node", "@types/bun"]
  }
}
```

---

### 6. Component Class Directive Errors

#### Error Message:
```
This type of directive is not valid on components
class:rotate-180={collapsed}
```

#### Cause:
Svelte 5 doesn't support class directives on component instances (like Lucide icons)

#### Solution:
Use ternary operator instead:
```svelte
<!-- ❌ Wrong -->
<ChevronLeft class:rotate-180={collapsed} />

<!-- ✅ Correct -->
<ChevronLeft class="{collapsed ? 'rotate-180' : ''}" />
```

---

### 7. Module Not Found Errors

#### Error: "Cannot find module '@/components/...'"

**Solution:**
```bash
# Ensure svelte-kit sync is run
bun run prepare

# Or manually
bunx svelte-kit sync
```

---

### 8. Build Errors

#### Error During `bun run build`

**Solution:**
```bash
# Clean everything
rm -rf .svelte-kit .vite node_modules/.vite build

# Check for errors
bun run check

# Build again
bun run build
```

---

### 9. Stats Not Updating

#### Symptoms:
- Quick stats widget shows zeros
- Top bar not updating
- Dashboard stats incorrect

#### Solution:
1. **Check database has data:**
```bash
bun verify-db.ts
```

2. **Check API endpoints:**
```bash
curl http://localhost:5173/api/stats
```

3. **Clear browser cache:**
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Or clear cache in DevTools

4. **Check console for errors:**
- Open DevTools → Console
- Look for failed API calls

---

### 10. Mobile Menu Not Working

#### Symptoms:
- Hamburger button doesn't open menu
- Overlay not showing
- Menu not closing

#### Solution:
1. **Check browser console for errors**
2. **Verify state management:**
   - `mobileMenuOpen` state should toggle
   - `closeMobileMenu` function should work
3. **Test in mobile view:**
   - Open DevTools
   - Toggle device toolbar (`Ctrl+Shift+M`)
   - Resize to < 768px

---

## General Troubleshooting Steps

### Step 1: Check Server Status
```bash
# Is dev server running?
curl http://localhost:5173

# Should return HTML (200 OK)
```

### Step 2: Check Console Errors
- Open Browser DevTools (`F12`)
- Check Console tab for red errors
- Check Network tab for failed requests

### Step 3: Clear All Caches
```bash
# Full clean
rm -rf .svelte-kit .vite node_modules/.vite

# Reinstall if needed
rm -rf node_modules bun.lock
bun install
```

### Step 4: Verify Dependencies
```bash
# Check versions
cat package.json | grep -A 5 "dependencies"

# Should show:
# - @sveltejs/kit: ^2.x
# - svelte: ^5.x
# - tailwindcss: ^3.x (NOT 4.x)
```

### Step 5: Test in Incognito
- Open browser in incognito/private mode
- Test without extensions
- Confirms it's not a cache/extension issue

---

## Quick Fixes Checklist

When something breaks, try these in order:

- [ ] 1. Hard refresh browser (`Ctrl+Shift+R`)
- [ ] 2. Restart dev server (`pkill vite dev` then `bun run dev`)
- [ ] 3. Clear caches (`rm -rf .svelte-kit .vite`)
- [ ] 4. Check console for errors
- [ ] 5. Verify database (`bun verify-db.ts`)
- [ ] 6. Test API endpoints (`curl http://localhost:5173/api/stats`)
- [ ] 7. Check Tailwind config (should be v3)
- [ ] 8. Reinstall dependencies (if all else fails)

---

## Development Best Practices

### To Avoid Issues:

1. **Always stop server properly:**
   ```bash
   # Use Ctrl+C, not terminal close
   ```

2. **Clear cache after big changes:**
   ```bash
   rm -rf .svelte-kit .vite
   ```

3. **Check types periodically:**
   ```bash
   bun run check
   ```

4. **Use Bun for everything:**
   ```bash
   # Not npm or pnpm
   bun install
   bun run dev
   ```

5. **Keep dependencies updated:**
   ```bash
   bun update
   ```

---

## Getting Additional Help

### If Issues Persist:

1. **Check Documentation:**
   - [README.md](./README.md)
   - [FIXES_APPLIED.md](./FIXES_APPLIED.md)
   - [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)

2. **Review Logs:**
   ```bash
   # Check terminal output
   bun run dev
   
   # Check browser console
   # F12 → Console tab
   ```

3. **Test Minimal Setup:**
   ```bash
   # Fresh clone approach
   cd ..
   git clone <repo>
   cd parking-dashboard
   bun install
   bun run src/lib/server/db/seed.ts
   bun run dev
   ```

4. **Report Issue:**
   - Use bug report template from [UX_TESTING_GUIDE.md](./UX_TESTING_GUIDE.md)
   - Include error messages
   - Include steps to reproduce
   - Include environment details

---

## Environment Requirements

### Verified Working Setup:
- **Bun**: v1.3.0+
- **Node**: Not required (using Bun)
- **OS**: macOS, Linux, Windows (WSL2)
- **Browser**: Chrome 120+, Firefox 120+, Safari 17+

### Check Your Versions:
```bash
bun --version    # Should be 1.3.0+
node --version   # Optional, not needed
```

---

## Known Issues

### 1. TypeScript Warnings (Safe to Ignore)
```
Cannot find module 'bun:sqlite'
Cannot find module 'path'
```
These are TypeScript type checking warnings. The code runs fine with Bun.

### 2. Accessibility Warnings (Non-blocking)
```
a11y_click_events_have_key_events
a11y_label_has_associated_control
```
These are Svelte linter warnings for accessibility. Not blocking functionality.

### 3. WebSocket HMR (Expected on Background)
When running `bun run dev` in background mode, WebSocket HMR may not work. Run in foreground for best development experience.

---

## Success Indicators

✅ **Everything Working When:**
- Server returns HTTP 200 at `http://localhost:5173`
- No red errors in browser console
- Sidebar loads with dark theme
- Top bar shows live clock
- Stats cards display numbers
- Navigation works between pages
- Mobile menu opens/closes
- Database has 20 parking spots

---

**Last Updated**: October 12, 2025  
**Applies To**: Parking Dashboard v1.0

