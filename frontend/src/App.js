import { PipelineToolbar } from "./components/toolbar";
import { PipelineUI } from "./pages/ui";
import { SubmitButton } from "./components/submit";
import { ThemeSwitcher } from "./components/ThemeSwitcher";

function App() {
  return (
    <div className="flex h-screen w-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <PipelineToolbar />
      </header>
      <main className="relative flex-1 overflow-hidden">
        <PipelineUI />
      </main>
      <footer className="flex items-center justify-end border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
        <SubmitButton />
      </footer>
      <ThemeSwitcher />
    </div>
  );
}

export default App;
