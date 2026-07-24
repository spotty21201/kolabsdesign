export interface ProjectVideo {
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
}

const PROJECT_VIDEOS: Record<string, ProjectVideo[]> = {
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
