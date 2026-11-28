/**
 * Component: AI Chat Box
 * Design system: IBM Carbon Design System
 * Variants: default, multi-line (grows up to 300px, then scrolls), file attachments, voice dictation, disabled
 * Usage: presentational prompt input. All state comes from props.
 * - `value` + `onChange`: message text. `onSubmit` receives the current text on Enter or send.
 * - `fileNames` + `onRemoveFile`: attached file chips. `onAttach` fires from the paperclip.
 * - `listening` + `onStop` + `onCancelDictation`: voice dictation view. `onVoiceInput` fires from the mic.
 */
import type { FormEvent, KeyboardEvent } from "react";
import { PaperclipIcon } from "../../icons/react/paperclip-icon";
import { MicrophoneIcon } from "../../icons/react/microphone-icon";
import { ArrowRightIcon } from "../../icons/react/arrow-right-icon";
import { DocumentIcon } from "../../icons/react/document-icon";
import { CloseIcon } from "../../icons/react/close-icon";
import { StopIcon } from "../../icons/react/stop-icon";

export interface AiChatBoxProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  fileNames?: string[];
  onAttach?: () => void;
  onRemoveFile?: (index: number) => void;
  listening?: boolean;
  disabled?: boolean;
  onSubmit?: (value: string) => void;
  onVoiceInput?: () => void;
  onStop?: () => void;
  onCancelDictation?: () => void;
  className?: string;
}

const iconButtonClasses =
  "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-light transition-colors duration-150 hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary outline-none disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-transparent";

const sendButtonClasses =
  "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-light disabled:cursor-not-allowed disabled:bg-disabled disabled:text-muted";

const DOTS = Array.from({ length: 72 }, (_, index) => index);

export function AiChatBox({
  value = "",
  onChange,
  placeholder = "Ask the AI assistant...",
  fileNames = [],
  onAttach,
  onRemoveFile,
  listening = false,
  disabled = false,
  onSubmit,
  onVoiceInput,
  onStop,
  onCancelDictation,
  className = "",
}: AiChatBoxProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full flex-col gap-2  border border-border bg-surface px-4 pt-3 pb-2 transition-colors duration-150 focus-within:border-primary ${className}`}
    >
      {fileNames.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {fileNames.map((name, index) => (
            <div
              key={`${name}-${index}`}
              className="flex h-8 max-w-60 items-center gap-2 rounded-lg bg-bg px-3 text-sm text-light"
            >
              <DocumentIcon className="h-4 w-4 shrink-0 text-muted" />
              <span className="truncate">{name}</span>
              <button
                type="button"
                onClick={() => onRemoveFile?.(index)}
                disabled={disabled}
                aria-label={`Remove ${name}`}
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center text-muted transition-colors hover:bg-surface-hover hover:text-light focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <textarea
        rows={1}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        readOnly={listening}
        disabled={disabled}
        className="field-sizing-content max-h-[300px] w-full resize-none overflow-y-auto bg-transparent text-base leading-6 tracking-tight text-light outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:text-muted"
      />

      <div className="flex items-center gap-2">
        {listening ? (
          <>
            <button
              type="button"
              onClick={onCancelDictation}
              aria-label="Cancel dictation"
              className={`${iconButtonClasses} border border-border`}
            >
              <CloseIcon className="h-4 w-4" />
            </button>
            <div aria-hidden="true" className="flex min-w-0 flex-1 items-center justify-between overflow-hidden px-2">
              {DOTS.map((dot) => (
                <span key={dot} className="h-0.5 w-0.5 shrink-0 rounded-full bg-muted" />
              ))}
            </div>
            <button
              type="button"
              onClick={onStop}
              aria-label="Stop dictation"
              className={`${iconButtonClasses} border border-border`}
            >
              <StopIcon className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onAttach}
              disabled={disabled}
              aria-label="Attach file"
              className={iconButtonClasses}
            >
              <PaperclipIcon className="h-5 w-5" />
            </button>
            <div className="flex-1" />
            <button
              type="button"
              onClick={onVoiceInput}
              disabled={disabled}
              aria-label="Voice input"
              className={iconButtonClasses}
            >
              <MicrophoneIcon className="h-5 w-5" />
            </button>
          </>
        )}

        <button
          type="submit"
          disabled={disabled}
          aria-label="Send message"
          className={sendButtonClasses}
        >
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}
