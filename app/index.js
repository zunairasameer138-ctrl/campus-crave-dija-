// Home screen = landing page + menu + order (Assignment Q1, Q3).
// The whole page is ONE FlatList: the hero is its header, the order summary is its footer.
import { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors, fonts, MAX_WIDTH } from '../constants/theme';
import { CAFE } from '../data/cafeInfo';
import { fetchMenuData } from '../lib/supabase';
import { loadCart, loadFavorites, saveCart, saveFavorites } from '../utils/storage';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import MenuCard from '../components/MenuCard';
import OrderSummary from '../components/OrderSummary';
import SurpriseModal from '../components/SurpriseModal';
import Toast from '../components/Toast';
import Footer from '../components/Footer';
import FeaturedItem from '../components/FeaturedItem';
import ConnectionBanner from '../components/ConnectionBanner';

export default function HomeScreen() {
  // ---------- state ----------
  const [menu, setMenu] = useState([]);
  const [categories, setCategories] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState('');
  const [count, setCount] = useState(0);          // total number of items in the order
  const [total, setTotal] = useState(0);          // total price in Rs.
  const [quantities, setQuantities] = useState({}); // { itemId: quantity }
  const [favorites, setFavorites] = useState([]); // [itemId, ...]
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Items');
  const [message, setMessage] = useState('');
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false); // true after the saved cart was read

  const listRef = useRef(null);
  const heroHeight = useRef(0);
  const messageTimer = useRef(null);
  const { width } = useWindowDimensions();

  // space on the left/right so the page content never gets wider than MAX_WIDTH
  const sidePad = Math.max(8, (width - MAX_WIDTH) / 2);

  // 1 column on phones, 2 on tablets, 3 on desktop
  const numColumns = width >= 1000 ? 3 : width >= 600 ? 2 : 1;

  // ---------- load menu data from Supabase ----------
  useEffect(() => {
    let cancelled = false;

    async function loadMenu() {
      try {
        const result = await fetchMenuData();
        if (cancelled) return;
        setCategories(result.categories);
        setMenu(result.menu);
      } catch (error) {
        if (!cancelled) {
          setMenuError(error instanceof Error ? error.message : String(error));
        }
      } finally {
        if (!cancelled) setMenuLoading(false);
      }
    }

    loadMenu();
    return () => {
      cancelled = true;
    };
  }, []);

  // ---------- load saved favourites and cart after the menu is available ----------
  useEffect(() => {
    if (menuLoading || menuError) return undefined;

    let cancelled = false;
    loadFavorites().then((saved) => {
      if (!cancelled) {
        setFavorites(saved.filter((id) => menu.some((item) => item.id === id)));
      }
    });

    loadCart().then((saved) => {
      // rebuild count and total from the saved quantities (only items that still exist)
      let savedCount = 0;
      let savedTotal = 0;
      const clean = {};
      menu.forEach((item) => {
        const qty = saved[item.id];
        if (qty > 0) {
          clean[item.id] = qty;
          savedCount += qty;
          savedTotal += qty * item.price;
        }
      });
      if (cancelled) return;
      setQuantities(clean);
      setCount(savedCount);
      setTotal(savedTotal);
      setCartLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, [menu, menuLoading, menuError]);

  // ---------- save the cart on the device after every change ----------
  useEffect(() => {
    if (cartLoaded) saveCart(quantities);
  }, [quantities, cartLoaded]);

  // ---------- which cards to show ----------
  const visibleItems = menu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.trim().toLowerCase());
    let matchesCategory = true;
    if (category === 'Favorites') matchesCategory = favorites.includes(item.id);
    else if (category !== 'All Items') matchesCategory = item.category === category;
    return matchesSearch && matchesCategory;
  });

  // lines for the order summary
  const orderLines = menu.filter((item) => quantities[item.id]).map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    quantity: quantities[item.id],
  }));

  // ---------- handlers ----------
  function showMessage(text) {
    setMessage(text);
    clearTimeout(messageTimer.current);
    messageTimer.current = setTimeout(() => setMessage(''), 1800);
  }

  function addOne(item) {
    setQuantities({ ...quantities, [item.id]: (quantities[item.id] || 0) + 1 });
    setCount(count + 1);
    setTotal(total + item.price);
  }

  // Tapping a card adds that item to the order (Assignment Q3)
  function handleAdd(item) {
    addOne(item);
    showMessage(`Added ${item.name}`);
  }

  function handleIncrease(id) {
    const item = menu.find((menuItem) => menuItem.id === id);
    if (item) addOne(item);
  }

  function handleDecrease(id) {
    const item = menu.find((menuItem) => menuItem.id === id);
    const current = quantities[id] || 0;
    if (current === 0) return; // never go below zero

    const updated = { ...quantities };
    if (current === 1) delete updated[id]; // quantity reached zero: remove the item
    else updated[id] = current - 1;

    setQuantities(updated);
    setCount(count - 1);
    setTotal(total - item.price);
  }

  // Clear Order button (Assignment Q3): everything back to zero
  function handleClear() {
    setQuantities({});
    setCount(0);
    setTotal(0);
  }

  function handleToggleFavorite(id) {
    const updated = favorites.includes(id)
      ? favorites.filter((favId) => favId !== id)
      : [...favorites, id];
    setFavorites(updated);
    saveFavorites(updated);
  }

  function handleClearSearch() {
    setSearch('');
  }

  // ---------- navigation helpers (scroll the page) ----------
  function handleHomePress() {
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  }
  function handleMenuPress() {
    listRef.current?.scrollToOffset({ offset: heroHeight.current, animated: true });
  }
  function handleOrderPress() {
    listRef.current?.scrollToEnd({ animated: true });
  }
  function handleSurprisePress() {
    setSurpriseOpen(true);
  }
  function handleSurpriseClose() {
    setSurpriseOpen(false);
  }

  // ---------- pieces of the page ----------
  const header = (
    <View>
      <View
        style={{ marginHorizontal: -sidePad }} // lets the hero use the FULL screen width
        onLayout={(event) => (heroHeight.current = event.nativeEvent.layout.height)}
      >
        <Hero
          onExplorePress={handleMenuPress}
          onOrderPress={handleOrderPress}
          onSurprisePress={handleSurprisePress}
        />
      </View>

      <FeaturedItem item={menu.find((item) => item.featured)} onAdd={handleAdd} />

      <View style={styles.menuHeader}>
        <Text style={styles.cafeName}>{CAFE.name.toUpperCase()} MENU</Text>
        <Text style={styles.count}>
          {menuLoading
            ? 'Loading menu...'
            : `${menu.length} ${menu.length === 1 ? 'item' : 'items'} on the menu`}
        </Text>
        <SearchBar value={search} onChangeText={setSearch} onClear={handleClearSearch} />
        <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
      </View>
    </View>
  );

  const footer = (
    <View>
      <OrderSummary
        orderLines={orderLines}
        count={count}
        total={total}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onClear={handleClear}
        onStartOrdering={handleMenuPress}
      />
      <Footer />
    </View>
  );

  return (
    <View style={styles.screen}>
      <ConnectionBanner />
      <NavBar
        onHomePress={handleHomePress}
        onMenuPress={handleMenuPress}
        onOrderPress={handleOrderPress}
        orderCount={count}
      />

      <FlatList
        ref={listRef}
        key={numColumns} // FlatList needs a new key when numColumns changes
        data={visibleItems}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ flex: 1 / numColumns }}>
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              image={item.image}
              onPress={() => handleAdd(item)}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={() => handleToggleFavorite(item.id)}
            />
          </View>
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {menuError ? `Unable to load menu: ${menuError}` : menuLoading ? 'Loading menu...' : 'No items found'}
          </Text>
        }
        ListFooterComponent={footer}
        contentContainerStyle={[styles.content, { paddingHorizontal: sidePad }]}
      />

      <Toast message={message} />
      <SurpriseModal
        visible={surpriseOpen}
        menu={menu}
        onAdd={handleAdd}
        onClose={handleSurpriseClose}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 40 },
  menuHeader: { paddingHorizontal: 10, paddingTop: 36, paddingBottom: 8, gap: 14 },
  cafeName: { fontFamily: fonts.heading, fontSize: 30, fontWeight: '900', color: colors.text },
  count: { fontSize: 16, fontWeight: '900', color: colors.ember },
  empty: { textAlign: 'center', fontSize: 18, color: colors.muted, paddingVertical: 40 },
});
