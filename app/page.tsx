import AIChat from "@/components/ai-chat";
import { ModeSwitcher } from "@/components/mode-switcher";

export default function Home() {
  return (
    <div className="w-screen h-screen flex justify-between ">
      <AIChat />
      <ModeSwitcher />
    </div>
  );
}
