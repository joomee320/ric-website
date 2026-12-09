import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { AboutPage } from '../../components/pages/AboutPage';

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <span data-src={src}>{alt}</span>,
}));

test('Content model: AboutPage shows the story and one card per team member', () => {
  const out = renderToStaticMarkup(
    <AboutPage
      content={{
        story_text: 'Two friends started this.',
        team: [
          { name: 'Sophy Yem', role: 'Program Director', bio: 'Leads the program.' },
          { name: 'Navin Moul', role: 'Program Director', bio: 'Co-founded it.' },
        ],
      }}
      ctaItems={[{ href: '/apply', label: 'Apply Now', variant: 'solid' }]}
      storyImage={{ src: '/photos/about/story.jpg', alt: 'Sophy and Navin in a temple doorway' }}
      teamPhotos={{
        'Sophy Yem': { src: '/photos/about/sophy-yem.jpg', alt: 'Sophy Yem' },
        'Navin Moul': { src: '/photos/about/navin-moul.jpg', alt: 'Navin Moul' },
      }}
    />,
  );
  expect(out).toContain('Our Story');
  expect(out).toContain('Two friends started this.');
  expect(out).toContain('Our Program Directors');
  expect(out).toContain('Sophy Yem');
  expect(out).toContain('Navin Moul');
  expect(out).toContain('Be part of the next cohort');
  expect(out).toContain('data-src="/photos/about/story.jpg"');
  expect(out).toContain('data-src="/photos/about/sophy-yem.jpg"');
  expect(out).toContain('data-src="/photos/about/navin-moul.jpg"');
});
