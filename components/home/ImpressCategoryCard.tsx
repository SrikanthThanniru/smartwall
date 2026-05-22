import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  href: string;
  image: string;
};

/** Uniform 4:3 frame so every category tile aligns in the row. */
export function ImpressCategoryCard({ title, href, image }: Props) {
  return (
    <li className="flex">
      <Link
        href={href}
        className="group flex h-full w-full flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-sw-sky/40 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-sw-pink/30"
      >
        <div className="img-hover-wrap relative aspect-[4/3] w-full shrink-0 bg-neutral-100">
          <Image
            src={image}
            alt=""
            fill
            className="img-hover object-cover"
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 180px"
          />
        </div>
        <h3 className="flex min-h-[2.75rem] flex-1 items-center justify-center px-2 py-3 text-center text-xs font-semibold text-sw-indigo sm:text-sm">
          {title}
        </h3>
      </Link>
    </li>
  );
}
