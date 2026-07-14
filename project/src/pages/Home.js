import { renderShell } from "../layouts/MainLayout.js";
import { mountHero } from "../components/Hero.js";
import { mountProductGrid } from "../components/ProductGrid.js";
import { mountNewsGrid } from "../components/NewsGrid.js";
import { mountStoreSection } from "../components/StoreSection.js";
import { mountFloatingButtons, orderProduct } from "../components/FloatingButtons.js";
import { getHeroSlides } from "../api/heroSlides.api.js";
import { getProducts } from "../api/products.api.js";
import { getNews } from "../api/news.api.js";
import { getStores } from "../api/stores.api.js";

export async function renderHomePage(rootEl) {
  const containers = renderShell(rootEl);

  const [slides, products, news, stores] = await Promise.all([
    getHeroSlides(),
    getProducts(),
    getNews(),
    getStores(),
  ]);

  mountHero(containers.heroContainer, slides);
  mountProductGrid(containers.productGridContainer, products, { onOrder: orderProduct });
  mountNewsGrid(containers.newsGridContainer, news);
  mountStoreSection(containers.storeContainer, stores);
  mountFloatingButtons(containers.floatingContainer);
}
