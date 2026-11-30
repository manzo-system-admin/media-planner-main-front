import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentSheet from "@/components/ContentSheet";
import TeamGallery from "@/components/TeamGallery";
import styles from "./page.module.css";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getTeamGallery } from "@/lib/cms/org";
import { getAboutContent } from "@/lib/cms/about";

export const dynamic = "force-dynamic";

const principles = [
  { number: "01", image: "/images/about/value-stars.png", title: "สร้างภาพลักษณ์ที่น่าเชื่อถือ", titleEn: "Build a trusted reputation", description: "สื่อสารตัวตนขององค์กรให้ชัดเจน และสร้างความเชื่อมั่นในทุกจุดสัมผัส", descriptionEn: "Clarify your identity and build confidence at every touchpoint." },
  { number: "02", image: "/images/about/value-partner.png", title: "เชื่อมโยงทุกความสัมพันธ์", titleEn: "Connect every relationship", description: "ประสานองค์กร สื่อมวลชน นักลงทุน และคู่ค้า ให้เข้าใจตรงกัน", descriptionEn: "Bring organizations, media, investors, and partners together." },
  { number: "03", image: "/images/about/value-growth.png", title: "เติบโตไปด้วยกัน", titleEn: "Grow together", description: "วางกลยุทธ์การสื่อสารที่ต่อยอดได้และเติบโตอย่างยั่งยืน", descriptionEn: "Create communication strategies that evolve with your business." },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return { title: `${dict.about.title} | Media Planner Consultant` };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const { about } = dict;
  const [teamGallery, content] = await Promise.all([
    getTeamGallery(),
    getAboutContent(),
  ]);
  const historyBody = content?.historyBody || about.historyBody;

  return (
    <ContentSheet>
      <header className={styles.intro} data-reveal data-reveal-repeat>
        <div className={styles.breadcrumb}>{about.breadcrumb}</div>
        <h1 className={styles.pageTitle}>{about.title}</h1>
        <Image className={styles.brandMark} src="/images/about/brand-mark-hq.png" alt="Media Planner" width={3284} height={1769} priority />
        <p className={styles.wordmark}>MEDIA PLANNER</p>
        <p className={styles.companyLine}>CONSULTANT CO., LTD.</p>
        <p className={styles.historyBody}>{historyBody}</p>
        <Link className={styles.moreLink} href="#vision">อ่านเพิ่มเติม <span aria-hidden="true">↓</span></Link>
      </header>

      <section className={styles.values} id="vision" aria-label={`${about.visionTitle} และ ${about.missionTitle}`}>
        <article className={styles.valueRow} data-reveal data-reveal-repeat>
          <div className={`${styles.valueCopy} ${styles.visionCopy}`}>
            <h2>{about.visionTitle}</h2>
            <p>
              <strong>ภาพลักษณ์</strong>องค์กรที่ดี นำไปสู่ความน่าเชื่อถือ ช่องทางการ<strong>สื่อสาร</strong>ที่ดี
              <br />นำไปสู่ประสิทธิภาพในการเข้าถึงกลุ่มเป้าหมาย การวางแผน<strong>กลยุทธ์</strong>ที่ดี
              <br />นำไปสู่กุญแจแห่ง <strong>“ความสำเร็จ”</strong>
            </p>
          </div>
          <div className={styles.valueImage}><Image src="/images/about/resilience-green-transparent.gif" alt={about.visionTitle} fill sizes="(max-width: 700px) 88vw, 40vw" unoptimized loading="eager" /></div>
        </article>
        <article className={`${styles.valueRow} ${styles.reverse}`} data-reveal data-reveal-repeat>
          <div className={styles.valueImage}><Image src="/images/about/training-green-transparent.gif" alt={about.missionTitle} fill sizes="(max-width: 700px) 88vw, 40vw" unoptimized loading="eager" /></div>
          <div className={`${styles.valueCopy} ${styles.missionCopy}`}>
            <h2>{about.missionTitle}</h2>
            <p>
              <strong>“เรา” เป็นส่วนหนึ่งของเบื้องหลังความสำเร็จ</strong>
              <br />ในการสร้างภาพลักษณ์ความน่าเชื่อถือเสริมแบรนด์ ให้กับบริษัทจดทะเบียน
              <br />ที่ก้าวสู่การเป็นบริษัทมหาชนในสายผู้สื่อข่าวและนักลงทุน
            </p>
            <p>
              <strong>“เรา” เป็นส่วนหนึ่งของเบื้องหลังความสำเร็จ</strong>
              <br />ในการวางแผนกลยุทธ์การขับเคลื่อนงานประชาสัมพันธ์และอีเวนต์
              <br />จนเกิดเทรนด์ เพื่อให้ผู้สื่อข่าวและนักลงทุนพูดถึงในตลาดหลักทรัพย์
            </p>
          </div>
        </article>
      </section>

      <section className={styles.principles} aria-labelledby="principles-title">
        <div className={styles.principleHeading} data-reveal data-reveal-repeat>
          <h2 id="principles-title">{locale === "th" ? <><em>“เปลี่ยน”</em> ความเงียบให้เป็น<br />ความน่าเชื่อถือที่ยั่งยืน</> : <>Turn silence into<br />lasting credibility</>}</h2>
        </div>
        <div className={styles.principleGrid}>
          {principles.map((item) => (
            <article className={styles.principleCard} key={item.number} data-reveal data-reveal-repeat>
              <div className={styles.principleTop}><span>{item.number}</span><Image src={item.image} alt="" width={56} height={48} /></div>
              <h3>{locale === "th" ? item.title : item.titleEn}</h3>
              <p>{locale === "th" ? item.description : item.descriptionEn}</p>
            </article>
          ))}
        </div>
        <p className={styles.promiseCopy} data-reveal data-reveal-repeat>“การประชาสัมพันธ์ไม่ใช่แค่การส่งสาร แต่คือการกำหนดทิศทางความสำเร็จ” ขององค์กรเพื่อตอลโจทย์ทุกความน่าเชื่อถือ</p>
      </section>

      <section className={styles.team} aria-label={about.teamTitle}>
        <TeamGallery photos={teamGallery} altFallback={about.teamTitle} revealOnScroll />
      </section>
    </ContentSheet>
  );
}
