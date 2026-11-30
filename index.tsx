import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ShopShell } from "@/components/shop/ShopShell";
import { ProductCard } from "@/components/shop/ProductCard";
import { categoriesQuery, productsQuery, hasWholesale, type Product, type Category } from "@/lib/shop";
import hero from "@/assets/chispa-productos-principal.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chispa y Confeti — Todo para tu fiesta, menudeo y mayoreo" },
      { name: "description", content: "Plásticos, vasos y platos, adornos, envolturas, esferas y piñatas. Precios de menudeo y mayoreo." },
      { property: "og:title", content: "Chispa y Confeti — Todo para tu fiesta" },
      { property: "og:description", content: "Catálogo con precios de menudeo y mayoreo. Pide por WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: hero.url },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: Index,
});

function Row({ title, items, cats, subtitle }: { title: string; subtitle?: string; items: Product[]; cats: Category[] }) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-5">
        <h2 className="text-3xl font-extrabold">{title}</h2>
        {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} cat={cats.find((c) => c.id === p.category_id)} />)}
      </div>
    </section>
  );
}

function Index() {
  const { data: cats = [] } = useQuery(categoriesQuery);
  const { data: prods = [] } = useQuery(productsQuery);
  const active = prods.filter((p) => p.active);
  return (
    <ShopShell>
      <section className="relative overflow-hidden bg-card">
        <img src={hero.url} alt="Productos de Chispa y Confeti: piñata de estrella, globos de XV años, esferas, vaso piña, dulcero de control, Santa y muñeco de nieve" width={1536} height={1024} fetchPriority="high" className="absolute inset-x-0 top-0 h-[260px] w-full object-cover object-right md:h-full md:object-contain" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-background/95 via-background/65 to-transparent md:block" />
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-[280px] md:py-16 lg:py-20">
          <p className="mb-3 inline-block rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">Menudeo y mayoreo</p>
          <h1 className="max-w-xl text-3xl font-extrabold leading-[1.05] text-foreground md:max-w-lg md:text-5xl lg:text-6xl">Todo para que tu fiesta brille</h1>
          <p className="mt-4 max-w-md text-lg text-foreground/85">Plásticos, desechables, adornos, envolturas, esferas y piñatas. Entre más compras, menos pagas.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/categoria/$slug" params={{ slug: "pinatas" }}>Ver piñatas</Link></Button>
            <Button asChild size="lg" variant="secondary"><Link to="/categoria/$slug" params={{ slug: "temporada" }}>Temporada</Link></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10">
        <h2 className="mb-5 text-3xl font-extrabold">Categorías</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cats.map((c) => (
            <Link key={c.id} to="/categoria/$slug" params={{ slug: c.slug }}
              className="confetti-bg group rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:shadow-pop">
              <div className="text-4xl transition group-hover:scale-110">{c.emoji}</div>
              <p className="mt-2 font-display text-lg font-bold">{c.name}</p>
              <p className="text-xs text-muted-foreground">{active.filter((p) => p.category_id === c.id).length} productos</p>
            </Link>
          ))}
        </div>
      </section>

      <Row title="Productos destacados" items={active.filter((p) => p.featured)} cats={cats} />
      <Row title="Más vendidos" items={[...active].sort((a, b) => b.sold_count - a.sold_count)} cats={cats} />
      <Row title="Novedades" items={active.filter((p) => p.is_new)} cats={cats} />
      <div className="bg-fiesta">
        <Row title="Precios especiales de mayoreo" subtitle="Compra por volumen y paga menos por pieza" items={active.filter((p) => p.wholesale_promo && hasWholesale(p) && p.wholesale_price > 0)} cats={cats} />
      </div>
    </ShopShell>
  );
}
