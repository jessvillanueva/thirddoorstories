import { getYouTubeId } from '@/lib/utils';

interface YouTubeEmbedProps {
  url: string;
  title: string;
}

export default function YouTubeEmbed({ url, title }: YouTubeEmbedProps) {
  const videoId = getYouTubeId(url);

  if (!videoId) {
    return (
      <div className="w-full aspect-video bg-charcoal flex items-center justify-center">
        <p className="text-offwhite/70">Invalid YouTube URL</p>
      </div>
    );
  }

  return (
    <div className="w-full aspect-video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-lg"
      />
    </div>
  );
}
