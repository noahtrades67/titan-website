/** Renders answer copy, where `**name**` is a company and `[1]` a citation. */
export function AnswerText({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|\[\d\])/).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (/^\[\d\]$/.test(part)) {
      return (
        <sup
          key={index}
          className="ml-0.5 font-sans text-[0.625em] font-semibold text-cite"
        >
          {/* The word joiner keeps a citation on the same line as its claim. */}
          {"\u2060"}
          {part}
        </sup>
      );
    }
    return part;
  });
}
