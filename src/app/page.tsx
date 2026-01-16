export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] bg-grid">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <span className="text-xl font-semibold text-white">Claude Hero</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-[#a3a3a3] hover:text-white transition-colors">Features</a>
            <a href="#install" className="text-sm text-[#a3a3a3] hover:text-white transition-colors">Install</a>
            <a
              href="https://github.com/ohmnow/claude-hero"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#caaf5e] px-4 py-2 text-sm font-medium text-[#0a0a0a] hover:bg-[#e0d192] transition-colors"
            >
              <GitHubIcon />
              View on GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#caaf5e]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#caaf5e]/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          {/* Logo Options Display */}
          <div className="mb-12 fade-in">
            <p className="text-sm text-[#737373] uppercase tracking-widest mb-8">Logo Options</p>
            <div className="flex flex-wrap justify-center gap-12">
              {/* Logo Option 1: Clean text + emoji */}
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#caaf5e]/30 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-4xl rocket-float">🚀</span>
                  <span className="text-3xl font-bold text-white tracking-tight">Claude Hero</span>
                </div>
                <span className="text-xs text-[#737373]">Option 1: Emoji Icon</span>
              </div>

              {/* Logo Option 2: Integrated rocket typography */}
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#caaf5e]/30 transition-all">
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-white tracking-tight">Claude</span>
                  <span className="text-3xl font-bold gradient-text tracking-tight ml-2">Hero</span>
                  <RocketIconSVG className="w-8 h-8 ml-2 text-[#caaf5e] rocket-float" />
                </div>
                <span className="text-xs text-[#737373]">Option 2: Integrated Icon</span>
              </div>

              {/* Logo Option 3: Abstract rocket badge */}
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#caaf5e]/30 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#caaf5e] to-[#9a8540] flex items-center justify-center">
                    <RocketIconSVG className="w-6 h-6 text-[#0a0a0a]" />
                  </div>
                  <span className="text-3xl font-bold text-white tracking-tight">Claude Hero</span>
                </div>
                <span className="text-xs text-[#737373]">Option 3: Badge Icon</span>
              </div>
            </div>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 fade-in fade-in-delay-1">
            <span className="text-white">Your </span>
            <span className="gradient-text">10X</span>
            <span className="text-white"> Pair Programmer</span>
          </h1>

          <p className="text-xl md:text-2xl text-[#a3a3a3] max-w-2xl mx-auto mb-10 fade-in fade-in-delay-2">
            An intelligent Claude Code plugin that watches your workflow and guides you to ship production-grade apps faster.
          </p>

          <div className="flex flex-wrap justify-center gap-4 fade-in fade-in-delay-3">
            <a
              href="#install"
              className="group flex items-center gap-2 rounded-full bg-[#caaf5e] px-8 py-4 text-lg font-semibold text-[#0a0a0a] hover:bg-[#e0d192] transition-all hover:scale-105"
            >
              Get Started
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://github.com/ohmnow/claude-hero"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-8 py-4 text-lg font-medium text-white hover:border-[#caaf5e]/50 hover:bg-white/5 transition-all"
            >
              <GitHubIcon />
              Star on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Claude Hero?
            </h2>
            <p className="text-xl text-[#a3a3a3] max-w-2xl mx-auto">
              Like having a senior developer watching over your shoulder, catching mistakes before they happen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="🛡️"
              title="Security Guardrails"
              description="Catches hardcoded secrets, dangerous git commands, and sensitive files before they're committed."
            />
            <FeatureCard
              icon="✅"
              title="Testing Reminders"
              description="Nudges you to run tests after code changes and before commits. Never deploy untested code again."
            />
            <FeatureCard
              icon="🎯"
              title="Workflow Guidance"
              description="Suggests best practices like using Plan mode for large tasks and /compact for long conversations."
            />
            <FeatureCard
              icon="🚀"
              title="Hero Mode"
              description="Phase-aware project management that tracks sprints, features, and guides you through your development flow."
            />
            <FeatureCard
              icon="📊"
              title="Context Awareness"
              description="Analyzes your conversation transcript to provide timely, relevant suggestions based on what you're doing."
            />
            <FeatureCard
              icon="⚡"
              title="Non-Blocking"
              description="Only critical security alerts block actions. Everything else is just gentle guidance that won't slow you down."
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 relative border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-[#a3a3a3] max-w-2xl mx-auto">
              Claude Hero hooks into Claude Code's event system to provide real-time guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="w-16 h-16 rounded-2xl bg-[#caaf5e]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Monitor</h3>
              <p className="text-[#a3a3a3]">
                Hooks into UserPromptSubmit and PostToolUse events to understand your workflow context.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="w-16 h-16 rounded-2xl bg-[#caaf5e]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Analyze</h3>
              <p className="text-[#a3a3a3]">
                Uses pattern matching and AI to detect risky operations, missing tests, and workflow issues.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="w-16 h-16 rounded-2xl bg-[#caaf5e]/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Guide</h3>
              <p className="text-[#a3a3a3]">
                Provides timely suggestions and blocks critical security issues before they cause damage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Section */}
      <section id="install" className="py-32 relative border-t border-white/5">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Quick Install
            </h2>
            <p className="text-xl text-[#a3a3a3]">
              Get started in under a minute.
            </p>
          </div>

          {/* Step 1 */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#caaf5e] text-[#0a0a0a] text-sm font-bold">1</span>
              <h3 className="text-lg font-semibold text-white">Install the package</h3>
            </div>
            <div className="code-block p-6">
              <code className="text-[#caaf5e]">npm install -g claude-hero</code>
            </div>
          </div>

          {/* Step 2 */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#caaf5e] text-[#0a0a0a] text-sm font-bold">2</span>
              <h3 className="text-lg font-semibold text-white">Add hooks to your Claude Code settings</h3>
            </div>
            <div className="code-block p-6 overflow-x-auto">
              <pre className="text-sm">
                <code className="text-[#a3a3a3]">{`// ~/.claude/settings.json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "matcher": "",
        "hooks": ["claude-hero"]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "",
        "hooks": ["claude-hero"]
      }
    ]
  }
}`}</code>
              </pre>
            </div>
          </div>

          {/* Step 3 */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#caaf5e] text-[#0a0a0a] text-sm font-bold">3</span>
              <h3 className="text-lg font-semibold text-white">Start coding with Claude Code</h3>
            </div>
            <p className="text-[#a3a3a3] ml-11">
              Claude Hero will automatically provide guidance as you work. That's it!
            </p>
          </div>

          <div className="text-center">
            <a
              href="https://github.com/ohmnow/claude-hero#installation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#caaf5e] hover:text-[#e0d192] font-medium transition-colors"
            >
              View full installation guide
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* GitHub Section */}
      <section className="py-32 relative border-t border-white/5">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="p-12 rounded-3xl border border-[#caaf5e]/20 bg-gradient-to-b from-[#caaf5e]/5 to-transparent golden-glow">
            <GitHubIcon className="w-16 h-16 mx-auto mb-6 text-white" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Open Source on GitHub
            </h2>
            <p className="text-xl text-[#a3a3a3] mb-8 max-w-lg mx-auto">
              Claude Hero is fully open source. Star the repo, report issues, or dive into the code.
            </p>
            <a
              href="https://github.com/ohmnow/claude-hero"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-[#0a0a0a] hover:bg-[#f5f5f5] transition-all hover:scale-105"
            >
              <GitHubIcon className="w-6 h-6" />
              ohmnow/claude-hero
            </a>
          </div>
        </div>
      </section>

      {/* Contributors Section */}
      <section id="contribute" className="py-32 relative border-t border-white/5">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Want to Contribute?
          </h2>
          <p className="text-xl text-[#a3a3a3] mb-8 max-w-2xl mx-auto">
            We welcome contributions! Whether it's new rules, bug fixes, or documentation improvements, we'd love to have you.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-left">
              <h3 className="text-lg font-semibold text-white mb-2">Add New Rules</h3>
              <p className="text-sm text-[#a3a3a3]">
                Extend the rule engine with new patterns and best practices for specific frameworks or workflows.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-left">
              <h3 className="text-lg font-semibold text-white mb-2">Improve Detection</h3>
              <p className="text-sm text-[#a3a3a3]">
                Help make our security checks and pattern matching smarter with fewer false positives.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-left">
              <h3 className="text-lg font-semibold text-white mb-2">Write Docs</h3>
              <p className="text-sm text-[#a3a3a3]">
                Help others get started by improving our documentation and creating tutorials.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/ohmnow/claude-hero/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#caaf5e]/50 px-8 py-4 text-lg font-medium text-[#caaf5e] hover:bg-[#caaf5e]/10 transition-all"
          >
            View Open Issues
            <ArrowRightIcon className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span className="text-lg font-semibold text-white">Claude Hero</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#737373]">
              <a href="https://github.com/ohmnow/claude-hero" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                GitHub
              </a>
              <a href="https://github.com/ohmnow/claude-hero/issues" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Issues
              </a>
              <a href="https://github.com/ohmnow/claude-hero#license" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                MIT License
              </a>
            </div>
            <p className="text-sm text-[#737373]">
              Built with 💛 for Claude Code developers
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#caaf5e]/30 hover:bg-white/[0.04] transition-all">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#caaf5e] transition-colors">
        {title}
      </h3>
      <p className="text-[#a3a3a3] leading-relaxed">
        {description}
      </p>
    </div>
  );
}

// SVG Icons
function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

function RocketIconSVG({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  );
}
