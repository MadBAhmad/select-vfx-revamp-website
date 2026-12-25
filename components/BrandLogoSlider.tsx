import Image from "next/image";
import styles from "./BrandLogoSlider.module.css";

const brands = [
  { name: "Amazon Studios", src: "/img/brand-logos/amazon.png", width: 275, height: 52 },
  { name: "Lionsgate", src: "/img/brand-logos/lionsgate.png", width: 800, height: 103 },
  { name: "Motion Picture Association", src: "/img/brand-logos/mpa.png", width: 2000, height: 1680 },
  { name: "Netflix", src: "/img/brand-logos/netflix.png", width: 77, height: 95 },
  { name: "Paramount", src: "/img/brand-logos/paramount.png", width: 123, height: 102 },
  {
    name: "Trusted Partner Network",
    src: "/img/brand-logos/trusted-partner-network.png",
    width: 215,
    height: 99,
  },
  { name: "Warner Bros.", src: "/img/brand-logos/warner-bros.png", width: 85, height: 88 },
];

export default function BrandLogoSlider() {
  return (
    <section className={styles.section} aria-label="Studio and organization logos">
      <ul className={styles.logos}>
        {brands.map((brand) => (
          <li className={styles.logo} key={brand.name}>
            <Image
              src={brand.src}
              alt={brand.name}
              width={brand.width}
              height={brand.height}
              sizes="(max-width: 520px) 42vw, (max-width: 800px) 22vw, 14vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
