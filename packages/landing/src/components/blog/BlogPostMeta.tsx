import type { FC } from 'react';
import { PiArticle, PiCalendarBlank, PiClock } from 'react-icons/pi';

interface BlogPostMetaProps {
  date: string;
  dateLabel: string;
  wordCount: number;
  readingTimeMinutes: number;
  className?: string;
}

const itemClassName = 'inline-flex items-center gap-1.5';
const iconClassName = 'h-4 w-4 shrink-0';

const BlogPostMeta: FC<BlogPostMetaProps> = ({
  date,
  dateLabel,
  wordCount,
  readingTimeMinutes,
  className,
}) => (
  <div
    className={`text-base-content/55 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm ${className ?? ''}`}>
    {dateLabel && (
      <span className={itemClassName}>
        <PiCalendarBlank aria-hidden="true" className={iconClassName} />
        <time dateTime={date}>{dateLabel}</time>
      </span>
    )}
    <span className={itemClassName}>
      <PiArticle aria-hidden="true" className={iconClassName} />
      {wordCount.toLocaleString('en-US')} words
    </span>
    <span className={itemClassName}>
      <PiClock aria-hidden="true" className={iconClassName} />
      {readingTimeMinutes} min read
    </span>
  </div>
);

export default BlogPostMeta;
