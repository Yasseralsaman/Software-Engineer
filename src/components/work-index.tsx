'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { categories, publicFile, type Category, type Project } from '@/lib/portfolio';
import { Icon } from './icon';
import { NetworkPathPreview } from './network-path';

function Feature({ project }: { project: Project }) {
  const isNetwork = project.slug === 'network-management';
  return (
    <article className={isNetwork ? 'featured-work network-feature' : 'featured-work'}>
      <div className="feature-info">
        <span className="project-kind">
          <span className="warm-dot" /> {project.category}
        </span>
        <h3>
          <Link href={`/projects/${project.slug}/`}>
            <bdi>{project.title}</bdi>
          </Link>
        </h3>
        <p className="feature-sub">{project.subtitle}</p>
        <p>{project.summary}</p>
        {project.stack.length > 0 && (
          <ul className="tech-line" aria-label="تقنيات المشروع">
            {project.stack.map((item) => (
              <li key={item} lang="en">{item}</li>
            ))}
          </ul>
        )}
        <Link href={`/projects/${project.slug}/`} className="feature-link">
          {isNetwork ? 'اطّلع على مشروع التخرّج' : 'اقرأ دراسة المشروع'} <Icon name="arrow" />
        </Link>
      </div>
      {isNetwork ? <NetworkPathPreview /> : (
        <div className="feature-art">
          <div className="feature-window">
            <div className="window-title" dir="ltr" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>ServerPlus / services</span>
            </div>
            <Image
              src={publicFile('media/serverplus-desktop.webp')}
              alt="صفحة الخدمات من مشروع ServerPlus تعرض خطتين للاستضافة جنبًا إلى جنب"
              width={1140}
              height={720}
            />
          </div>
        </div>
      )}
    </article>
  );
}

export function WorkIndex({ items }: { items: Project[] }) {
  const [selected, setSelected] = useState<Category>('الكل');
  const visible = selected === 'الكل' ? items : items.filter((project) => project.category === selected);
  return (
    <section id="projects" className="work-section" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 id="projects-title">أعمال مختارة</h2>
            <p>ما بنيته، وما خصّصته، وكيف اتخذت قرارات التنفيذ.</p>
          </div>
          <div role="group" aria-label="تصفية المشاريع" className="filters interactive-only">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={category === selected}
                onClick={() => setSelected(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <span className="sr-only" aria-live="polite">
          عدد المشاريع المعروضة: {visible.length}
        </span>
        <div className="work-results">
          {visible.map((project) =>
            project.slug === 'network-management' || project.slug === 'serverplus' ? (
              <Feature key={project.slug} project={project} />
            ) : (
              <article key={project.slug} className="project-row">
                <div className={`row-icon kind-${project.slug}`}>
                  <Icon
                    name={
                      project.slug === 'portfolio' ? 'code' : project.slug === 'yasser-bot' ? 'fork' : 'book'
                    }
                    width="23"
                    height="23"
                  />
                </div>
                <div className="row-name">
                  <span>{project.category}</span>
                  <h3>
                    <Link href={`/projects/${project.slug}/`}>
                      <bdi>{project.title}</bdi>
                    </Link>
                  </h3>
                </div>
                <p>{project.subtitle}</p>
                <Link
                  href={`/projects/${project.slug}/`}
                  className="row-arrow"
                  aria-label={`دراسة مشروع ${project.title}`}
                >
                  <Icon name="arrow" />
                </Link>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
