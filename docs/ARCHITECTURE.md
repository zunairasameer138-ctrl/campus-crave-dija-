# ARCHITECTURE - Campus Café

> Update this file when a file, component or data flow changes.

## 1. Tech stack (and why)
| Tool | Why |
|---|---|
| Expo + Expo Router | The assignment asks for it. Files inside `app/` become screens. |
| React Native (`FlatList`, `StyleSheet`) | Same code runs on phone and web. |
| `react-native-web` | Lets the same app run as a website. |
| `expo-video` | Plays the hero video (muted, looping). |
| `@react-native-async-storage/async-storage` | Saves favourites and the cart on the device (browser: localStorage). |
| `@react-native-community/netinfo` | Tells us if the phone/browser is online (connection strip). |
| `@supabase/supabase-js` | Fetches categories and available menu items from Supabase. |

No Redux or UI library. The menu is remote; the cart and favourites remain local. Plain `useState`.

## 2. Folder structure (directory tree)
```
campus-cafe/
├── app/                      SCREENS (Expo Router: file name = page URL)
│   ├── _layout.js            frame around all screens (hides default header)
│   ├── index.js              "/"         home: hero, featured, menu, order  (Assignment Q1, Q3)
│   ├── about.js              "/about"    who we are
│   └── contact.js            "/contact"  hours, location, phone, social links
├── components/               SMALL REUSABLE PIECES (one job each)
│   ├── MenuCard.js           one food card                                   (Assignment Q2)
│   ├── NavBar.js             top bar: Home, Menu, About, Contact, My Order
│   ├── Logo.js               Campus Café logo
│   ├── Hero.js               headline, buttons, burger animation video
│   ├── FeaturedItem.js       big highlighted menu item
│   ├── SearchBar.js          search box
│   ├── CategoryFilter.js     category buttons
│   ├── OrderSummary.js       order lines, + / -, Items, Total, Clear Order
│   ├── SurpriseModal.js      Surprise Me popup
│   ├── ConnectionBanner.js   online / offline strip
│   ├── Toast.js              "Added ..." message
│   └── Footer.js             cafe info strip
├── data/
│   ├── menu.js               static image mappings and local descriptions by menu slug
│   └── cafeInfo.js           name, hours, contact (placeholders!)
├── lib/
│   └── supabase.js           Supabase client and menu/category queries
├── constants/theme.js        colours, fonts, max width (the ONE theme file)
├── utils/
│   ├── format.js             formatPrice(350) -> "Rs. 350"
│   └── storage.js            save / load favourites and cart (AsyncStorage)
├── assets/                   images (cut from the video) + hero video (from the animation)
├── public/_redirects         Netlify: make /about work after refresh
├── vercel.json               Vercel: build settings + same rewrite
└── docs/                     SCOPE, ARCHITECTURE, DOCUMENTATION, PART_B_ANSWERS
```

## 3. How the screen is built
```
index.js (HomeScreen) - holds ALL the state
 ├─ ConnectionBanner
 ├─ NavBar
 ├─ FlatList
 │    ├─ header : Hero + FeaturedItem + menu count + SearchBar + CategoryFilter
 │    ├─ rows   : MenuCard x N        (or "No items found")
 │    └─ footer : OrderSummary + Footer
 ├─ Toast
 └─ SurpriseModal
```

## 4. State (all in `app/index.js`)
| State | Type | Meaning |
|---|---|---|
| `menu` | array | Available products fetched from Supabase and paired with local images |
| `categories` | array | Category names fetched from Supabase |
| `menuLoading` | boolean | Whether the initial remote menu request is pending |
| `menuError` | string | Error shown if the remote menu cannot be loaded |
| `count` | number | items in the order (shown as "Items: N") |
| `total` | number | price in Rs. (shown as "Total: Rs. N") |
| `quantities` | object `{id: qty}` | how many of each item (needed for + / - and subtotals); saved on the device |
| `cartLoaded` | boolean | true after the saved cart was read (so we never overwrite it with an empty one) |
| `favorites` | array of ids | hearted items (also saved on device) |
| `search` | string | text in the search box |
| `category` | string | selected filter chip |
| `message` | string | text of the toast |
| `surpriseOpen` | boolean | is the Surprise popup open |

`visibleItems` and `orderLines` are **not** state: they are calculated from the state on every render.

## 5. Data flow (props go down, handlers go up)
```
Supabase categories/menu_items --> lib/supabase.js --> index.js
data/menu.js --static local images/details by slug------^
index.js --filter by search+category--> FlatList --> MenuCard
MenuCard tap     --onPress-->  handleAdd(item)  --> count, total, quantities change
OrderSummary +/- --onIncrease/onDecrease--> handleIncrease / handleDecrease
OrderSummary btn --onClear--> handleClear --> everything back to 0
Heart tap        --onToggleFavorite--> handleToggleFavorite --> state + AsyncStorage
```

## 6. Component props
| Component | Props |
|---|---|
| MenuCard | `name, price, details, image, onPress, isFavorite, onToggleFavorite` |
| OrderSummary | `orderLines, count, total, onIncrease, onDecrease, onClear, onStartOrdering` |
| SearchBar | `value, onChangeText, onClear` |
| CategoryFilter | `categories, selected, onSelect` |
| SurpriseModal | `visible, menu, onAdd, onClose` |
| NavBar | `onHomePress, onMenuPress, onOrderPress, orderCount` |
| Hero | `onExplorePress, onOrderPress, onSurprisePress` |
| FeaturedItem | `item, onAdd` |
| ConnectionBanner | none (reads the connection with `useNetInfo`) |
| Toast | `message` |

## 7. Decisions
| Decision | Reason |
|---|---|
| One FlatList for the whole home page | Avoids a FlatList inside a ScrollView (React Native warns about it) and keeps "Items / Total below the list" |
| `count` and `total` kept as state | The assignment asks for it literally (see recommendation 1 in DOCUMENTATION.md) |
| Favourites in AsyncStorage | Small, local, works offline (Part B answer b) |
| Menu and categories in Supabase | Menu changes can be shared without shipping a new app build |
| Images remain local in `data/menu.js` | Stable bundled assets mapped by the Supabase menu slug |
| Theme in one file (`constants/theme.js`) | Change a colour once, whole site changes. v1.2 style = dark hero + cream poster page |
| Hero is full width using a negative margin in `index.js` | The page content is limited to 1100px, but the hero video must touch both screen edges |
| Video also starts from a `statusChange` listener in `Hero.js` | Some browsers ignore the first `play()` call |
| Cart saved on the device | Feature 6/7: the cart survives closing the app and works offline |
| Hero video = the burger animation converted from GIF to MP4 | 8 MB GIF becomes about 1 MB, same look, loops silently |

## 8. Change log
| Date | Change |
|---|---|
| 2026-12-04 | First architecture (phase 1) |
| 2026-12-06 | Dark theme, Logo, FeaturedItem, ConnectionBanner, contact screen, saved cart |
| 2026-12-06 | v1.2 restyle: full-screen Hero, poster-style theme (thick borders, hard shadows) |
| 2026-12-06 | Menu and categories load from Supabase; product images remain local |
