import React from 'react';
import Layout from '../layout';
import Seo from '../components/seo';
import CategoryPageHeader from '../components/category-page-header';
import './playground.scss';

function PlaygroundPage() {
  return (
    <Layout>
      <Seo title="Playground" />
      <CategoryPageHeader title="Playground" subtitle="포트폴리오" />
      <div className="playground-container">
        <iframe
          src="/portfolio/index.html"
          title="Portfolio"
          className="playground-iframe"
          allowFullScreen
        />
      </div>
    </Layout>
  );
}

export default PlaygroundPage;
