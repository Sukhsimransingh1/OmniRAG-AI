export default function TypingLoader() {
  return (
    <div className="flex items-center gap-1.5 px-2">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-bounce [animation-duration:0.8s]" />
      <div
        className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-bounce [animation-duration:0.8s]"
        style={{ animationDelay: "0.2s" }}
      />
      <div
        className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-bounce [animation-duration:0.8s]"
        style={{ animationDelay: "0.4s" }}
      />
    </div>
  );
}