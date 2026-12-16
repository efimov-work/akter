import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Calculator from '@/components/Calculator';
import RouteFrame from '@/components/RouteFrame';
import { articlePath, articles, getArticle, GUIDE_PATH, guideMetadata, guideUrl } from '@/lib/guide';
import { requestHref } from '@/lib/interest';
import { absolute, siteUrl } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return guideMetadata(articlePath(slug), article.title, article.description, article.image, 'article');
}

function isExternalComplexUrl(href: string) {
  return href.includes('akter-galaxy.ru');
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const canonical = guideUrl(articlePath(slug));
  const { image } = article;
  const filteredSources = article.sources?.filter((s) => !isExternalComplexUrl(s.href));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: `${siteUrl()}/` },
          { '@type': 'ListItem', position: 2, name: 'Гид', item: guideUrl(GUIDE_PATH) },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonical }
        ]
      },
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: article.title,
        description: article.description,
        image: image ? absolute(image.img) : undefined,
        inLanguage: 'ru-RU',
        mainEntityOfPage: canonical,
        isPartOf: { '@id': `${siteUrl()}/#website` },
        about: { '@id': `${siteUrl()}/#complex` }
      }
    ]
  };

  return (
    <RouteFrame className="guide-shell">
      <div className="guide-wrap">
        <nav className="guide-crumbs" aria-label="Путь по сайту">
          <Link href="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <Link href={GUIDE_PATH}>Гид</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{article.title}</span>
        </nav>

        <article>
          <header className={image ? 'guide-article-hero' : 'guide-article-hero guide-article-hero--text'}>
            <div className="guide-article-title">
              <h1>{article.title}</h1>
              <p className="guide-lead">{article.description}</p>
            </div>
            {image && (
              <figure className="guide-cover">
                <img
                  className={article.plan ? 'guide-plan-media' : undefined}
                  src={image.img}
                  alt={image.alt}
                  fetchPriority="high"
                  width={960}
                  height={600}
                />
                {image.credit && !isExternalComplexUrl(image.credit.href) ? (
                  <figcaption>
                    <a href={image.credit.href} target="_blank" rel="noopener noreferrer">
                      {image.credit.label}
                    </a>
                  </figcaption>
                ) : (
                  <figcaption>
                    {article.plan ? 'Типовая схема планировки «Актёр Гэлакси»' : 'Материалы комплекса «Актёр Гэлакси»'}
                  </figcaption>
                )}
              </figure>
            )}
          </header>

          <div className="guide-prose">
            <nav className="article-contents" aria-label="Содержание статьи">
              <strong>В этой статье</strong>
              <ol>
                {article.sections.map((section, index) => (
                  <li key={section.title}>
                    <a href={`#part-${index + 1}`}>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>

            {article.sections.map((section, index) => (
              <section key={section.title} id={`part-${index + 1}`}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            {filteredSources && filteredSources.length > 0 && (
              <div className="guide-sources">
                <h2>Источники</h2>
                <ul>
                  {filteredSources.map((source) => (
                    <li key={source.href}>
                      {source.href.startsWith('/') ? (
                        <Link href={source.href}>{source.label}</Link>
                      ) : (
                        <a href={source.href} target="_blank" rel="noopener noreferrer">
                          {source.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <aside className="guide-callout" aria-label="Подбор апартаментов">
              <div>
                <h2>Подобрать апартаменты в «Актёр Гэлакси»</h2>
                <p>Пришлём актуальные предложения и расчёт доходности под ваш бюджет.</p>
              </div>
              <div className="guide-callout-actions">
                {article.action && (
                  <Link className="guide-btn-ghost" href={article.action.href}>
                    {article.action.label}
                  </Link>
                )}
                <Link className="guide-btn" href={requestHref(`Статья гида: ${article.title}`)}>
                  <span>Обсудить апартаменты</span>
                  <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
                </Link>
              </div>
            </aside>
          </div>
        </article>

        {(slug === 'raschet-dohodnosti' || slug === 'dohodnost') && (
          <div style={{ marginTop: 40 }}>
            <Calculator />
          </div>
        )}

        <section className="guide-related" aria-labelledby="guide-related-title">
          <h2 id="guide-related-title">Материалы по теме</h2>
          <ul>
            {article.related.map((relatedSlug) => {
              const related = getArticle(relatedSlug);
              return (
                related && (
                  <li key={relatedSlug}>
                    <Link href={articlePath(relatedSlug)}>{related.title}</Link>
                  </li>
                )
              );
            })}
          </ul>
        </section>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </RouteFrame>
  );
}
