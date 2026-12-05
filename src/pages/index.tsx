import {FC, memo} from 'react';

import CommandPalette from '../components/CommandPalette';
import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Contact from '../components/Sections/Contact';
import Hero from '../components/Sections/Hero';
import Skills from '../components/Sections/Skills';
import TopBar from '../components/Sections/TopBar';
import Trace from '../components/Sections/Trace';
import SiteStateProvider from '../components/SiteState';
import {homePageMeta} from '../data/data';

const Home: FC = memo(() => {
  return (
    <Page {...homePageMeta}>
      <SiteStateProvider>
        <div id="top" />
        <TopBar />
        <main>
          <Hero />
          <Trace />
          <Skills />
          <About />
        </main>
        <Contact />
        <CommandPalette />
      </SiteStateProvider>
    </Page>
  );
});

export default Home;
