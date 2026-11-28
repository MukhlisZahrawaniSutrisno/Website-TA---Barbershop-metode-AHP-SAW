import type { Barbershop } from "../data/barbershops";
import a from "../data/photos-a.json";
import b from "../data/photos-b.json";
import c from "../data/photos-c.json";
import d from "../data/photos-d.json";

export const photoSources: Record<string, string> = { ...a, ...b, ...c, ...d };

export function ShopPhoto({ shop }: { shop: Barbershop }) {
  if (!photoSources[shop.id_barbershop]) return null;
  return (
    <img className="shop-photo" src={`/barbershops/${shop.id_barbershop}.jpg`}
      alt={`Foto atau logo ${shop.nama_barbershop}`}
      width={640} height={360} loading="lazy" />
  );
}
