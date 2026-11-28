import type { ComponentProps } from "react";
import { AiChatBox as CollectionAiChatBox } from "../../../components/inputs/react/ai-chat-box";

export type AppAiChatBoxProps = ComponentProps<typeof CollectionAiChatBox>;

export function AppAiChatBox(props: AppAiChatBoxProps) {
  return <CollectionAiChatBox {...props} />;
}
