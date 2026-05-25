import React, { useEffect, useRef, useState } from 'react';
import Layout from '../layout';
import Seo from '../components/seo';
import CategoryPageHeader from '../components/category-page-header';
import './playground.scss';

const IFRAME_W = 1280;
const IFRAME_H = 720;
const THUMB_H = 180;

const projects = [
  {
    id: 'portfolio',
    title: 'first portfolio website',
    description: '첫번째 포트폴리오 사이트',
    tags: [],
    demoUrl: '/portfolio/index.html',
    githubUrl: 'https://github.com/lian-rla/first-portfolio',
  },
];

function ProjectCard({ project }) {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(THUMB_H / IFRAME_H);

  useEffect(() => {
    const update = () => {
      if (wrapRef.current) {
        const w = wrapRef.current.offsetWidth;
        const scaleByW = w / IFRAME_W;
        const scaleByH = THUMB_H / IFRAME_H;
        setScale(Math.max(scaleByW, scaleByH));
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div className="playground-card">
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="playground-card-thumbnail"
        ref={wrapRef}
      >
        <div className="playground-thumbnail-iframe-wrap">
          <iframe
            src={project.demoUrl}
            title={`${project.title} preview`}
            className="playground-thumbnail-iframe"
            style={{
              width: IFRAME_W,
              height: IFRAME_H,
              transform: `scale(${scale})`,
            }}
            tabIndex={-1}
            aria-hidden="true"
            scrolling="no"
          />
        </div>
        <div className="playground-card-overlay">
          <span className="playground-card-view-btn">열기</span>
        </div>
      </a>
      <div className="playground-card-content">
        {project.tags.length > 0 && (
          <div className="playground-card-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="playground-tag">{tag}</span>
            ))}
          </div>
        )}
        <h3 className="playground-card-title">{project.title}</h3>
        <p className="playground-card-desc">{project.description}</p>
        <div className="playground-card-links">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="playground-link"
          >
            GitHub
          </a>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="playground-link playground-link-demo"
          >
            Demo
          </a>
        </div>
      </div>
    </div>
  );
}

function PlaygroundPage() {
  return (
    <Layout>
      <Seo title="Playground" />
      <CategoryPageHeader title="Playground" subtitle="사이드 프로젝트 모음" />

      <div className="playground-wrapper">
        <div className="playground-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default PlaygroundPage;
