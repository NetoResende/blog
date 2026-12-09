import { formatDateTime, formatDistanceToNow } from "@/utils/format-date-time";
import PostHeading from "../PostHeading";

type PostSummaryProps = {
  postHeading: "h1" | "h2";
  postLink: string;
  createdAt: string;
  title: string;
  except: string;
};

export default function PostSummary({
  postHeading,
  postLink,
  createdAt,
  title,
  except,
}: PostSummaryProps) {
  return (
    <div className="flex flex-col gap-4 sm:justify-center">
      <time
        className="text-slate-600 block text-sm/tight"
        dateTime={createdAt}
        title={formatDistanceToNow(createdAt)}
      >
        {formatDateTime(createdAt)}
      </time>
      <PostHeading as={postHeading} url={postLink}>
        {title}
      </PostHeading>
      <p>{except}</p>
    </div>
  );
}
