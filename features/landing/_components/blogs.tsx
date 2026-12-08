import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Reveal from "@/components/common/reveal/reveal";
import SectionHeader from "@/components/common/section-header/section-header";
import { blog1, blog2, blog3, blog4, blog5, blog6 } from "@/public/images";

interface BlogPost {
  slug: string;
  title: string;
  readTime: string;
  date: string;
  image: StaticImageData;
  className: string;
}

const POSTS: BlogPost[] = [
  {
    slug: "budgeting",
    title: "Budgeting",
    readTime: "7 min",
    date: "May 20, 2026",
    image: blog1,
    className: "md:col-span-6 md:h-96",
  },
  {
    slug: "cardless-banking-and-agency-banking",
    title: "Cardless Banking & Agency Banking",
    readTime: "10 minutes",
    date: "Nov 27, 2025",
    image: blog2,
    className: "md:col-span-3 md:h-96",
  },
  {
    slug: "qr-payments-in-ethiopia-how-dashen-bank-is-driving-cashless-transformation",
    title: "QR Payments in Ethiopia: How Dashen Bank Is Driving Cashless Transformation",
    readTime: "5 minutes",
    date: "Nov 27, 2025",
    image: blog3,
    className: "md:col-span-3 md:h-96",
  },
  {
    slug: "cardless-banking-and-agency-banking-how-dashen-bank-is-expanding-financial-access-across",
    title: "Cardless Banking & Agency Banking: How Dashen Bank Is Expanding Financial Access Across Ethiopia",
    readTime: "10 minutes",
    date: "Nov 27, 2025",
    image: blog4,
    className: "md:col-span-4 md:h-64",
  },
  {
    slug: "dashen-s-edil-game-celebrates-over-1-200-victorious-customers",
    title: "Dashen’s Edil Game Celebrates Over 1,200 Victorious Customers!",
    readTime: "10 minutes",
    date: "Nov 17, 2025",
    image: blog5,
    className: "md:col-span-4 md:h-64",
  },
  {
    slug: "no-internet-no-problem-exploring-the-offline-capabilities-of-the-dashen-bank-super-app",
    title: "No Internet? No Problem! Exploring the Offline Capabilities of the Dashen Bank Super App",
    readTime: "10 minutes",
    date: "Nov 17, 2025",
    image: blog6,
    className: "md:col-span-4 md:h-64",
  },
];

export default function Blogs() {
  return (
    <section id="blogs" className="flex flex-col items-center gap-8 bg-background px-6 py-12 md:py-20">
      <SectionHeader
        title="Blogs"
        description="Carry Dashen Super App with you wherever you go. Our mobile app provides a smooth and secure banking experience."
        href="/blogs"
        linkLabel="See All Blogs"
      />
      <div className="grid w-full max-w-6xl grid-cols-1 gap-3 md:grid-cols-12">
        {POSTS.map((post, index) => (
          <Reveal key={post.slug} delay={index * 0.05} className={`h-48 ${post.className}`}>
            <Link
              href={`/blogs/${post.slug}`}
              className="relative block size-full overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring md:rounded-3xl"
            >
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_0%,rgba(0,0,0,0.3)_40%,rgba(0,0,0,0.6)_70%,rgba(0,0,0,0.85)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 px-3 pb-3 text-white md:px-5 md:pb-5">
                <div className="mb-1 flex items-center justify-between text-xs md:mb-2 md:text-sm">
                  <span>{post.readTime}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="line-clamp-2 text-xs font-semibold leading-tight md:text-sm lg:text-base">
                  {post.title}
                </h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}