import { listedProducts } from '../lib/catalog';
import { siteOrigin } from '../lib/site';

export default function sitemap() {
  return [
    { url: `${siteOrigin}/` },
    { url: `${siteOrigin}/products` },
    ...listedProducts.map(({ id }) => ({
      url: `${siteOrigin}/products/${encodeURIComponent(id)}`,
    })),
  ];
}
