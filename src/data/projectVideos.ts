export interface ProjectVideo {
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
}

const PROJECT_VIDEOS: Record<string, ProjectVideo[]> = {
  sitepilot: [
    {
      title: 'SitePilot — Development Intelligence for Real Estate',
      description:
        'Explore three development strategies and compare their spatial and planning implications before choosing a direction.',
      youtubeUrl: 'https://www.youtube.com/watch?v=FwUcc0RxXLA',
      thumbnail: '/images/youtube/sitepilot-youtube-thumbnail.png',
    },
  ],
  'the-meeting-room': [
    {
      title: 'The Meeting Room — Product walkthrough',
      description:
        'See how one case becomes a structured review by a Coordinator, independent Experts, and a Reviewer.',
      youtubeUrl: 'https://youtu.be/EHbpB8B6EmU?si=hppbLiq0dngjWt1-',
      thumbnail: '/images/youtube/the-meeting-room-youtube-thumbnail.png',
    },
  ],
};

export function getProjectVideos(slug: string): ProjectVideo[] {
  return PROJECT_VIDEOS[slug] ?? [];
}
