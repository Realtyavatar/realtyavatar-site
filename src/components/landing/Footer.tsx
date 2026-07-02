export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10" style={{ background: "#060810" }}>
      <div className="container flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#2342B0] to-[#4169E1] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/><path d="M7 18v-5h6v5" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/></svg>
          </div>
          <span className="font-bold text-[14px] text-white">RealtyAvatar<span className="text-[#d4a03c]">.ai</span></span>
        </div>
        <p className="text-[12px] text-white/25">© 2026 RealtyAvatar. All rights reserved.</p>
        <div className="flex items-center gap-6">
          {[["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "mailto:hello@realtyavatar.ai"]].map(([l, href]) => (
            <a key={l} href={href} className="text-[12px] text-white/30 hover:text-white/60 transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
