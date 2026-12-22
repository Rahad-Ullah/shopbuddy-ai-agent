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
      if (part.state !== "output-available") {
        <p key={index} className="tool-note">
          Looking up order...
        </p>;
      }
      const output = part.output as { error?: string };
      return (
        <p key={index} className="tool-note">
          {output.error ? "Order not found ✖" : "Order found ✔"}
        </p>
      );
    }
    return null;
  });
}
