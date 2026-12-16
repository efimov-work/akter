'use client';

import { asset, BASE_PATH } from '@/lib/asset';
import { ArrowUpRight, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type ArticleCard = {
  path: string;
  title: string;
  description: string;
  headings: string[];
  thumb?: string;
  plan?: boolean;
};

type TopicGroup = {
  id: string;
  title: string;
  articles: ArticleCard[];
};

function normalize(value: string) {
  return value.toLowerCase().replaceAll('ё', 'е').replace(/[^а-яa-z0-9]+/g, ' ').trim();
}

export default function GuideDirectory({ topics }: { topics: TopicGroup[] }) {
  const [query, setQuery] = useState('');
  const terms = normalize(query).split(' ').filter(Boolean);

  const results = topics
    .map((group) => ({
      ...group,
      articles: group.articles.filter(({ title, description, headings }) => {
        if (!terms.length) return true;
        const text = normalize([title, description, ...headings].join(' '));
        return terms.every((term) => text.includes(term));
      })
    }))
    .filter((group) => group.articles.length > 0);

  const count = results.reduce((sum, group) => sum + group.articles.length, 0);

  return (
    <>
      <search className="guide-search">
        <label className="guide-search-field">
          <Search size={19} strokeWidth={1.8} aria-hidden />
          <input
            type="search"
            aria-label="Поиск по гиду"
            placeholder="Поиск по статьям: цены, пляж, атриум, аренда, ипотека…"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </label>
        <span className="guide-search-status" role="status">
          {query.trim() ? `Найдено статей: ${count}` : ''}
        </span>
      </search>

      {results.length > 0 ? (
        <nav className="guide-topics" aria-label="Темы гида">
          {results.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
        </nav>
      ) : (
        <div className="guide-empty">
          <p>По запросу «{query}» статей не найдено.</p>
          <button type="button" className="guide-reset" onClick={() => setQuery('')}>
            Показать все статьи
          </button>
        </div>
      )}

      {results.map((group) => (
        <section className="guide-group" key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
          <h2 id={`${group.id}-title`}>{group.title}</h2>
          <div className="guide-grid">
            {group.articles.map((article) => (
              <Link className="guide-card" key={article.path} href={article.path}>
                {article.thumb && (
                  <img
                    className={article.plan ? 'guide-plan-media' : undefined}
                    src={BASE_PATH && article.thumb.startsWith(BASE_PATH + '/') ? article.thumb : asset(article.thumb)}
                    width={640}
                    height={360}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="guide-card-text">
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <span className="guide-card-more">
                    Читать материал <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
