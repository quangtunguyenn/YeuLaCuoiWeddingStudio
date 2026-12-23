import type { CSSProperties, ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Độ trễ (ms) trước khi chữ đầu tiên xuất hiện */
  delay?: number;
  /** Chỉ số bắt đầu, để nối hiệu ứng giữa nhiều dòng */
  start?: number;
};

/** Tách câu thành từng từ, mỗi từ trồi lên khỏi mặt nạ khi vào khung nhìn. */
export function SplitWords({ text, as: Tag = "span", className, delay = 0, start = 0 }: Props) {
  const words = text.split(" ");
  return (
    <Tag
      data-split=""
      className={className}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {/* đọc màn hình nhận cả câu; các từ tách rời chỉ để tạo hiệu ứng */}
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="split-word">
          <span style={{ "--i": i + start } as CSSProperties}>{w}</span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
