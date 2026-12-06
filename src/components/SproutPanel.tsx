import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { ChatMessage } from '../types'
import { CloseIcon, SendIcon, SparkIcon } from './Icons'

type Props = {
  open: boolean
  onOpen: () => void
  onClose: () => void
  messages: ChatMessage[]
  thinking: boolean
  suggestions: string[]
  onSend: (text: string) => void
  contextLabel?: string
}

export default function SproutPanel({ open, onOpen, onClose, messages, thinking, suggestions, onSend, contextLabel }: Props) {
  const [value, setValue] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const node = scrollRef.current
    if (!node) return
    node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking, open])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 240)
    return () => window.clearTimeout(timer)
  }, [open])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!value.trim()) return
    onSend(value.trim())
    setValue('')
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="group fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full border border-line bg-paper/95 p-1.5 pr-2 shadow-[0_24px_50px_-24px_rgba(23,53,42,0.55)] backdrop-blur transition hover:border-sage-deep hover:bg-paper sm:bottom-6 sm:right-6 sm:pr-4"
        aria-label="Open Sprout AI assistant"
      >
        <span className="relative">
          <img
            src="/assets/sprout.webp"
            alt=""
            className="h-12 w-12 rounded-full object-cover ring-1 ring-sage-deep/60"
          />
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-paper bg-green" />
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-[12px] font-medium leading-tight text-forest">Ask Sprout</span>
          <span className="block text-[10px] leading-tight text-muted">Botanical guide</span>
        </span>
        <SparkIcon className="mr-1 hidden h-3.5 w-3.5 text-gold sm:block" />
      </button>
    )
  }

  return (
    <div
      className="animate-fade-up fixed inset-x-3 bottom-3 z-50 flex h-[min(78dvh,620px)] flex-col overflow-hidden rounded-[1.6rem] border border-line bg-paper shadow-[0_40px_80px_-40px_rgba(23,53,42,0.65)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[398px]"
      role="dialog"
      aria-label="Sprout AI botanical assistant"
    >
      <div className="flex items-center gap-3 border-b border-line/80 bg-gradient-to-r from-sage/50 via-paper to-gold-soft/30 px-4 py-3.5">
        <img
          src="/assets/sprout.webp"
          alt="Sprout, botanical research companion"
          className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-sage-deep/60"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-display text-[17px] leading-none text-forest">Sprout</p>
            <span className="h-1.5 w-1.5 rounded-full bg-green" />
            <span className="text-[9px] uppercase tracking-[0.12em] text-muted">local demo</span>
          </div>
          <p className="mt-1 truncate text-[10.5px] text-muted">
            {contextLabel ? `Exploring ${contextLabel}` : 'Botanical research companion'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-2 text-muted transition hover:bg-cream/80 hover:text-forest"
          aria-label="Close assistant"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <p className="border-b border-line/70 bg-ivory/70 px-4 py-2 text-[9.5px] leading-relaxed text-muted">
        Rule-based answers from this prototype’s illustrative dataset. No external AI service is connected.
      </p>

      <div ref={scrollRef} className="scroll-soft flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.map((message) =>
          message.role === 'assistant' ? (
            <div key={message.id} className="max-w-[92%]">
              <div className="rounded-2xl rounded-tl-md border border-line/80 bg-ivory/90 px-3.5 py-2.5 text-[12.5px] leading-relaxed whitespace-pre-line text-forest-soft">
                {message.text}
              </div>
            </div>
          ) : (
            <div key={message.id} className="ml-auto max-w-[88%]">
              <div className="rounded-2xl rounded-tr-md bg-forest px-3.5 py-2.5 text-[12.5px] leading-relaxed text-paper/95">
                {message.text}
              </div>
            </div>
          ),
        )}
        {thinking && (
          <div className="max-w-[70%]">
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line/80 bg-ivory/90 px-3.5 py-3">
              <span className="sprout-dot h-1.5 w-1.5 rounded-full bg-green" />
              <span className="sprout-dot h-1.5 w-1.5 rounded-full bg-green [animation-delay:140ms]" />
              <span className="sprout-dot h-1.5 w-1.5 rounded-full bg-green [animation-delay:280ms]" />
              <span className="ml-1.5 text-[10px] text-muted">reading the graph…</span>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-line/70 px-4 pb-3 pt-2.5">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2">
          {suggestions.slice(0, 3).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onSend(suggestion)}
              className="shrink-0 rounded-full border border-line bg-cream/50 px-2.5 py-1.5 text-[10.5px] text-forest-soft transition hover:border-sage-deep hover:bg-cream"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="flex items-center gap-1.5 rounded-full border border-line bg-ivory/80 p-1 pl-3.5 transition focus-within:border-sage-deep">
          <label htmlFor="sprout-input" className="sr-only">
            Ask Sprout a question
          </label>
          <input
            id="sprout-input"
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Ask about a plant or a name…"
            className="min-w-0 flex-1 bg-transparent py-2 text-[12.5px] text-ink outline-none placeholder:text-muted/70"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={!value.trim()}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-paper transition hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send question"
          >
            <SendIcon className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
