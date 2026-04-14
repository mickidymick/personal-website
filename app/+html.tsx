import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <link rel="icon" type="image/png" href="/favicon.png" />

        <title>J. Zach McMichael - Systems Researcher</title>
        <meta name="description" content="PhD Candidate at University of Tennessee-Knoxville researching memory systems for heterogeneous hardware. Creator of VMem and lead plugin developer for yed." />
        <meta name="author" content="J. Zach McMichael" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="J. Zach McMichael - Systems Researcher" />
        <meta property="og:description" content="PhD Candidate researching memory systems for heterogeneous hardware. Creator of VMem, lead plugin developer for yed." />
        <meta property="og:image" content="/linkedin-banner.png" />
        <meta property="og:url" content="https://zachmcmichael.com" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="J. Zach McMichael - Systems Researcher" />
        <meta name="twitter:description" content="PhD Candidate researching memory systems for heterogeneous hardware. Creator of VMem, lead plugin developer for yed." />
        <meta name="twitter:image" content="/linkedin-banner.png" />

        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
