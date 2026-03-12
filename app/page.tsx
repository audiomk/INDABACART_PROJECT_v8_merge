import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <Button>Button</Button>
      </main>
    </div>
  );
}
