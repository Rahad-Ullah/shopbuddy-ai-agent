import type { UIMessage } from "ai";

type MessageContentProps = {
  message: UIMessage;
  onApprovalResponse?: (approvalId: string, approved: boolean) => void;
};

// The parts of each message are shown here.
export function MessageContent({ message }: MessageContentProps) {
  return message.parts.map((part, index) => {
    if (part.type === "text") {
      return <p key={index}>{part.text}</p>;
    }
    if (part.type === "tool-getOrderStatus") {
      return (
        <p key={index} className="tool-note">
          {part.state === "output-available"
            ? "Order found ✔"
            : "Looking up order..."}
        </p>
      );
    }
    return null;
  });
}
