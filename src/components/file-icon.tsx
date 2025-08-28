
import type { LucideProps } from "lucide-react";
import { File, FileImage, FileText, FileVideo, Music, Archive } from "lucide-react";

type Props = {
  mimeType: string;
} & LucideProps;

export function FileIcon({ mimeType, ...props }: Props) {
  if (mimeType.startsWith("image/")) {
    return <FileImage {...props} />;
  }
  if (mimeType.startsWith("video/")) {
    return <FileVideo {...props} />;
  }
  if (mimeType.startsWith("audio/")) {
    return <Music {...props} />;
  }
  if (mimeType === "application/pdf") {
    return <FileText {...props} />;
  }
  if (
    mimeType.startsWith("text/") ||
    mimeType === "application/json"
  ) {
    return <FileText {...props} />;
  }
  if (
    mimeType === "application/zip" ||
    mimeType === "application/x-rar-compressed" ||
    mimeType === "application/x-7z-compressed" ||
    mimeType === "application/gzip" ||
    mimeType === "application/x-tar"
  ) {
    return <Archive {...props} />;
  }

  return <File {...props} />;
}
