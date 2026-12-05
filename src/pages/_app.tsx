import 'tailwindcss/tailwind.css';
import '../globalStyles.scss';

import type {AppProps} from 'next/app';
import {Instrument_Sans, Martian_Mono} from 'next/font/google';
import {memo} from 'react';

const mono = Martian_Mono({subsets: ['latin'], axes: ['wdth'], display: 'swap'});
const sans = Instrument_Sans({subsets: ['latin'], display: 'swap', adjustFontFallback: false});

const MyApp = memo(({Component, pageProps}: AppProps): JSX.Element => {
  return (
    <>
      {/* Set on :root so portalled dialogs get the fonts too. */}
      <style global jsx>{`
        :root {
          --font-mono: ${mono.style.fontFamily};
          --font-sans: ${sans.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
});

export default MyApp;
