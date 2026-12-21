import type { UIMessage } from "ai";

type MessageContentProps = {
  message: UIMessage;
  onApprovalResponse?: (approvalId: string, approved: boolean) => void;
};

// The parts of each message are shown here.
export function MessageContent({}: MessageContentProps) {
  return null;
}
