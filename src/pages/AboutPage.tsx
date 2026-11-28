import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

export function AboutPage() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        About
      </Typography>
      {/* The story from the profile README (github.com/prettyrocket). */}
      <Box component="section">
        <Typography sx={{ mb: 2 }}>
          I built my first <Link href="https://en.wikipedia.org/wiki/GeoCities">geocities</Link> way
          back in 2001 as a roleplay page for my character on{' '}
          <Link href="https://www.darkages.com/index.html">Dark Ages</Link> (back then I went by
          Tsunamii). I built my first scripts for <Link href="https://www.mirc.com/">mIRC</Link>{' '}
          around the same time. By 2007 I was building MySpace sites for me and my friends and
          slinging lobbies at the main square in Varrock. That&apos;s about when I lost my way. I
          stopped playing most video games and forgot about the joy of programming.
        </Typography>
        <Typography sx={{ mb: 2 }}>
          By 2013 I was three years into earning two degrees that interested me academically, but
          felt like miserable (if not lucrative) career choices. When I took my first class Comp Sci
          my love for computing and creating came rushing back to me. I finished up those degrees
          and pivoted to earning my Master&apos;s in Comp Sci. I felt like I&apos;d finally found
          something I was good at, something I loved, <strong>and</strong> something that made
          money.
        </Typography>
        <Typography sx={{ mb: 2 }}>
          I spent much of 2023 and 2024 unemployed in the wake of the 2022 Twitter layoffs. I had
          lost my way again. I wasn&apos;t interviewing well, and I was questioning my career
          choices. I almost left the industry when a cybersecurity startup took me in and gave me a
          Copilot license for VS Code. Then I picked up Cursor and paid out of pocket 10 months
          ahead of the org&apos;s blessing. It was a professional game changer. (I promise I&apos;m
          about to get to the point.)
        </Typography>
        <Typography sx={{ mb: 2 }}>
          In early 2026, <Link href="https://wiseoldman.net/players/Hot%20Melons">my partner</Link>{' '}
          reintroduced me to OSRS and RuneLite and man did it <strong>HIT</strong>. Then something
          beautiful happened... I built{' '}
          <Link href="https://runelite.net/plugin-hub/show/better-monster-examine">
            Better Monster Examine
          </Link>
          . It was my first serious personal project with Claude and even though I <em>could</em>{' '}
          write the code myself - let&apos;s be honest - I wouldn&apos;t have. At the time of this
          writing it has just under 7k downloads, so it hasn&apos;t been a wild success. But for the
          first time in 25 years I married video games and programming. For the first time{' '}
          <strong>in my life</strong> I feel like I can have an idea and see it through to the end.
        </Typography>
        <Typography sx={{ mb: 2 }}>
          All that is to say... I&apos;ve done my time writing code by hand and AI assisted
          development saved my career and brought a joy back to computing I haven&apos;t felt since
          2001.
        </Typography>
      </Box>
    </>
  );
}
