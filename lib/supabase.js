import { createClient } from '@supabase/supabase-js';
import {
  LEGACY_ID_BY_SLUG,
  MENU_DETAILS_BY_SLUG,
  MENU_FALLBACK_IMAGE_BY_CATEGORY,
  MENU_IMAGE_BY_SLUG,
} from '../data/menu';

const configuredSupabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const supabaseUrl = configuredSupabaseUrl
  ?.replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    'Missing Supabase configuration. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.',
  );
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

export async function fetchMenuData() {
  const [categoriesResult, itemsResult] = await Promise.all([
    supabase.from('categories').select('id,name,slug,sort_order').order('sort_order'),
    supabase
      .from('menu_items')
      .select(
        'id,category_id,name,slug,description,price,is_featured,is_available,sort_order',
      )
      .eq('is_available', true)
      .order('sort_order'),
  ]);

  if (categoriesResult.error) {
    throw new Error(`Could not load cafe categories: ${categoriesResult.error.message}`);
  }
  if (itemsResult.error) {
    throw new Error(`Could not load menu items: ${itemsResult.error.message}`);
  }

  const categories = categoriesResult.data || [];
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const categoryOrder = new Map(categories.map((category, index) => [category.id, index]));

  const menu = (itemsResult.data || []).map((row) => {
    const category = categoryById.get(row.category_id);
    if (!category) {
      throw new Error(`Menu item "${row.name}" references a category that was not loaded.`);
    }

    return {
      id: LEGACY_ID_BY_SLUG[row.slug] || row.id,
      databaseId: row.id,
      name: row.name,
      price: Number(row.price),
      category: category.name,
      details: row.description || MENU_DETAILS_BY_SLUG[row.slug] || 'No details yet',
      image:
        MENU_IMAGE_BY_SLUG[row.slug] ||
        MENU_FALLBACK_IMAGE_BY_CATEGORY[category.name],
      featured: Boolean(row.is_featured),
      slug: row.slug,
      sortOrder: row.sort_order,
      categoryOrder: categoryOrder.get(category.id),
    };
  });

  menu.sort(
    (first, second) =>
      first.categoryOrder - second.categoryOrder || first.sortOrder - second.sortOrder,
  );

  if (menu.length > 0 && !menu.some((item) => item.featured)) {
    menu[0].featured = true;
  }

  return {
    categories: categories.map((category) => category.name),
    menu: menu.map(({ sortOrder, categoryOrder: _categoryOrder, ...item }) => item),
  };
}
