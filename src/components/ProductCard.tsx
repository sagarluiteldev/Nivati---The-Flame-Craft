"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/data";
import { useAppContext } from "@/context/AppContext";
import { CardBagIcon, TemplateStarIcon } from "@/components/Icons";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const { addToCart } = useAppContext();
  const secondaryImage =
    product.gallery && product.gallery.length > 1 ? product.gallery[1] : null;

  return (
    <article className="bg-surface p-[8px] sm:p-[10px] h-full flex flex-col gap-[12px] sm:gap-[20px] group">
      <Link href={`/shop/${product.id}`} className="block w-full shrink-0">
        <div className="relative aspect-[10/11] w-full overflow-hidden bg-creme">
          <Image
            src={product.img}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />

          {secondaryImage && (
            <Image
              src={secondaryImage}
              alt={`${product.title} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out"
            />
          )}
        </div>
      </Link>

      <div className="flex items-end justify-between gap-[6px] sm:gap-[10px] mt-auto">
        <Link
          href={`/shop/${product.id}`}
          className="min-w-0 flex-1 flex flex-col items-start gap-[6px] sm:gap-[8px]"
        >
          <div className="flex items-center gap-[5px] sm:gap-[8px]">
            <div className="flex items-center gap-[2px] sm:gap-[4px] text-olive" aria-hidden="true">
              {[...Array(5)].map((_, idx) => (
                <TemplateStarIcon key={idx} className="w-[11px] h-[11px] sm:w-[15px] sm:h-[15px]" />
              ))}
            </div>
            <span className="text-[12px] sm:text-[14px] font-sans font-semibold text-ink leading-none">
              4.9
            </span>
          </div>

          <h3 className="font-serif text-[15px] sm:text-[18px] font-normal leading-[1.2] text-ink line-clamp-1 sm:line-clamp-none">
            {product.title}
          </h3>

          <p className="font-sans font-bold text-[14px] sm:text-[16px] leading-[1.2] text-ink">
            Rs {product.price}
          </p>
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart({
              id: product.id,
              title: product.title,
              price: product.price,
              quantity: 1,
              image: product.img,
            });
          }}
          className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] shrink-0 bg-white hover:bg-olive text-ink hover:text-white flex items-center justify-center transition-colors duration-300 cursor-pointer"
          aria-label={`Add ${product.title} to cart`}
          title="Add to cart"
        >
          <CardBagIcon className="w-[17px] h-[17px] sm:w-[20px] sm:h-[20px]" />
        </button>
      </div>
    </article>
  );
}
