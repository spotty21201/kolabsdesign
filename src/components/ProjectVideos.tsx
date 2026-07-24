import Image from 'next/image';
import { ExternalLink, Play } from 'lucide-react';

import type { ProjectVideo } from '@/data/projectVideos';

interface ProjectVideosProps {
  videos: ProjectVideo[];
}

export function ProjectVideos({ videos }: ProjectVideosProps) {
  if (videos.length === 0) return null;

  return (
    <section
      aria-labelledby="project-videos-title"
      className="mt-16 border-t border-border-gray pt-16"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2
            id="project-videos-title"
            className="flex items-center gap-3 text-lg font-bold uppercase tracking-widest text-charcoal"
          >
            <span className="inline-block h-px w-8 bg-gray-300" />
            Watch
          </h2>
        </div>

        <div className="space-y-8 md:col-span-8">
          {videos.map((video) => (
            <a
              key={video.youtubeUrl}
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${video.title} on YouTube`}
              className="group block"
            >
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-border-gray bg-charcoal shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <Image
                  src={video.thumbnail}
                  alt={`${video.title} video thumbnail`}
                  fill
                  sizes="(min-width: 768px) 640px, calc(100vw - 2rem)"
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-charcoal/0 transition group-hover:bg-charcoal/10" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF0033] text-white shadow-xl transition duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                    Watch on YouTube
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal transition-colors group-hover:text-primary">
                    {video.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-charcoal/60">
                    {video.description}
                  </p>
                </div>
                <ExternalLink
                  className="mt-1 h-5 w-5 shrink-0 text-charcoal/40 transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
