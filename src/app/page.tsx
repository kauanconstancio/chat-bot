import { Chat } from "@/components/Chat";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-dvh w-full px-5 py-5 relative bg-black">
      <span className="w-80 h-80 center top-15 md:left-[60%] overflow-hidden blur-[100px] bg-purple-600 absolute rounded-full z-1"></span>
      <span className="w-80 h-80 center bottom-30 md:bottom-60 md:right-[50%] blur-[100px] bg-purple-600 absolute rounded-full z-1"></span>
      <span className="w-80 h-80 center md:left-[50%] md:bottom-10 blur-[100px] bg-purple-600 absolute rounded-full z-1"></span>
      <Chat />
    </div>
  );
}
