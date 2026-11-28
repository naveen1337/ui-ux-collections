import { useState } from "react";
import { AppAiChatBox } from "../components/app_ai-chat-box";

const multilineMessage =
  "Can you analyze the attached financial reports and summarize the key Q3 growth metrics?\n\nFocus on revenue by region, margin changes versus Q2, and any churn signals in the enterprise segment.\n\nCan you analyze the attached financial reports and summarize the key Q3 growth metrics?\n\nFocus on revenue by region, margin changes versus Q2, and any churn signals in the enterprise segment.";

export function AiChatBoxPage() {
  const [defaultMessage, setDefaultMessage] = useState("");
  const [multiMessage, setMultiMessage] = useState(multilineMessage);
  const [multiFiles, setMultiFiles] = useState(["Q3_Report.pdf", "Data.csv"]);
  const [dictation, setDictation] = useState("This is for a test. This is for a test. This is for a test");

  return (
    <main className="flex flex-col gap-10 p-8">
      <section className="flex flex-col gap-1">
        <p className="text-sm text-muted">Home /</p>
        <h1 className="text-4xl font-light">AI Chat Box</h1>
        <p className="text-sm text-muted">
          Prompt input for AI assistants with multi-line text, file attachments and voice dictation.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-x-10 gap-y-12">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">01 Default</p>
          <AppAiChatBox
            value={defaultMessage}
            onChange={setDefaultMessage}
            onSubmit={() => setDefaultMessage("")}
            onAttach={() => {}}
            onVoiceInput={() => {}}
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">02 Multi-line with files</p>
          <AppAiChatBox
            value={multiMessage}
            onChange={setMultiMessage}
            onSubmit={() => setMultiMessage("")}
            fileNames={multiFiles}
            onRemoveFile={(index) =>
              setMultiFiles((files) => files.filter((_, i) => i !== index))
            }
            onAttach={() => {}}
            onVoiceInput={() => {}}
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">03 Voice dictation</p>
          <AppAiChatBox
            listening
            value={dictation}
            onChange={setDictation}
            onStop={() => {}}
            onCancelDictation={() => setDictation("")}
          />
        </div>
      </section>
    </main>
  );
}
