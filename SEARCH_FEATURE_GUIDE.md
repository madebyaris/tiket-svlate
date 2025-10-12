# 🔍 Search Feature User Guide

## Quick Start

The search feature on the **Kelola Spot Parkir** page allows you to quickly find parking spots by:
- Spot number (e.g., A1, B5)
- Vehicle plate number (e.g., B 1234 ABC)
- Status (Tersedia/Terisi)

## How to Use

### 1. Search by Spot Number

**Use Case**: Find a specific parking spot

**Steps**:
1. Click the search box
2. Type the spot number (e.g., "A1", "B5")
3. Results filter instantly

**Example**:
```
Search: "A1"
Result: Shows only spot A1
```

### 2. Search by Plate Number

**Use Case**: Find where a specific vehicle is parked

**Steps**:
1. Click the search box
2. Type part of the plate number (e.g., "1234", "B 5678")
3. See the spot with that vehicle

**Example**:
```
Search: "1234"
Result: Shows spot A1 with vehicle B 1234 ABC
```

### 3. Filter by Status

**Use Case**: See only available or occupied spots

**Steps**:
1. Click the status dropdown
2. Select:
   - **Semua Status**: Show all spots
   - **Tersedia**: Show only available spots
   - **Terisi**: Show only occupied spots

**Example**:
```
Filter: "Tersedia"
Result: Shows all 15 available spots
```

### 4. Combine Search + Filter

**Use Case**: Find specific spots that match criteria

**Steps**:
1. Type in search box (e.g., "B")
2. Select status (e.g., "Terisi")
3. See only occupied B-series spots

**Example**:
```
Search: "B"
Filter: "Terisi"
Result: Shows B2, B5 (occupied B spots)
```

### 5. Clear Filters

**Steps**:
1. Click **"Reset Filter"** button
2. All filters cleared instantly
3. Shows all 20 spots

## UI Elements

### Search Input
```
┌──────────────────────────────────────────────────┐
│ 🔍 Cari spot (A1, B5) atau plat nomor...       │
└──────────────────────────────────────────────────┘
```
- Real-time filtering as you type
- Searches both spot number and plate number
- Case-insensitive search

### Status Dropdown
```
┌─────────────────┐
│ Semua Status  ▼ │
└─────────────────┘
```
Options:
- **Semua Status**: Show all (default)
- **Tersedia**: Available spots only
- **Terisi**: Occupied spots only

### Result Counter
```
Menampilkan 5 dari 20 spot                [Reset Filter]
```
- Shows filtered count vs total
- Only appears when filters are active
- Click "Reset Filter" to clear

## Stats Cards Behavior

The stats cards update based on your search/filter:

**Without Filters**:
```
Total Spot    Terisi    Tersedia
    20          5          15
```

**With Filter (Tersedia)**:
```
Total Spot    Terisi    Tersedia
    15          0          15
```

**With Search ("A")**:
```
Total Spot    Terisi    Tersedia
    10          1          9
(Shows only A-series spots)
```

## Empty State

When no spots match your criteria:

```
         ⬜
    (Square Icon)
    
Tidak ada spot yang sesuai
Coba ubah kata kunci pencarian
```

**What to do**:
- Check your spelling
- Try searching with fewer characters
- Clear filters and try again

## Search Tips

### ✅ Good Searches

| Search | Result |
|--------|--------|
| `A` | All A-series spots (A1-A10) |
| `1` | All spots ending in 1 (A1, B1) |
| `A1` | Exact spot A1 |
| `1234` | Vehicle with plate containing 1234 |
| `B 5678` | Vehicle B 5678 DEF |

### ❌ Common Mistakes

| Search | Why it fails |
|--------|--------------|
| (empty) + Filter Semua | Nothing filtered, shows all |
| `C1` | No C-series spots exist |
| `XYZ 999` | No matching plate number |

## Real-World Examples

### Example 1: Customer asking for their car location

**Customer**: "Where is my car? Plate B 1234 ABC"

**Action**:
1. Type "1234" in search
2. See spot A1 with B 1234 ABC
3. Tell customer: "Your car is at spot A1"

### Example 2: Finding next available spot

**Action**:
1. Select "Tersedia" from dropdown
2. See all 15 available spots (A2, A4, A5, etc.)
3. Assign next vehicle to first available

### Example 3: Checking specific area

**Need**: Check if any A-series spots are available

**Action**:
1. Type "A" in search
2. Select "Tersedia" from dropdown
3. See all available A spots (A2, A4, A5, A6, A8, A9, A10)

### Example 4: Finding occupied B spots

**Action**:
1. Type "B" in search
2. Select "Terisi" from dropdown
3. See B2 (B 9012 GHI) and B5 (D 3456 JKL)

## Performance

- **Instant Results**: Updates as you type
- **No Loading**: Filtering happens client-side
- **Smooth**: No page reload or API calls
- **Responsive**: Works on mobile devices

## Keyboard Shortcuts

- **Tab**: Move from search to filter dropdown
- **Enter**: (in search) Maintain current filter
- **Escape**: Clear search field
- **Arrow Keys**: Navigate dropdown options

## Mobile Usage

On mobile devices:
- Search box stacks above dropdown
- Full width for easy typing
- Touch-friendly buttons
- Same functionality as desktop

## Troubleshooting

### Search not working?
- ✅ Check if you're on `/spots` page
- ✅ Refresh the page
- ✅ Try clearing browser cache

### No results showing?
- ✅ Click "Reset Filter" button
- ✅ Check your search term spelling
- ✅ Try searching with fewer characters

### Stats not updating?
- ✅ This is normal - stats show filtered results
- ✅ Clear filters to see total stats

## Advanced Usage

### Partial Matching

The search uses "contains" logic:

```
Search: "B"
Matches: B1, B2, B3, ..., B10
        B 1234 ABC, B 5678 DEF (plates)
```

### Case Insensitive

Works with any case:
```
"a1" = "A1" = "a1"
"b 1234" = "B 1234"
```

### Multiple Filters

Combine search + status for precise results:
```
Search: "A"
Status: "Terisi"
Result: Only occupied A spots (A1, A3, A7)
```

## Benefits

🎯 **Fast**: Instant filtering
🔍 **Flexible**: Search multiple fields
📊 **Smart**: Stats update automatically
🎨 **Clear**: Visual feedback
📱 **Responsive**: Works everywhere
♿ **Accessible**: Keyboard navigation

---

**Need Help?** Just click "Reset Filter" to start fresh!

**Page**: http://localhost:5173/spots
**Last Updated**: October 12, 2025

