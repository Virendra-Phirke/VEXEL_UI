import { VexelLoader } from "@/components/vexel-loader";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center bg-background px-6 py-20">
      <VexelLoader label="Loading route" />
    </div>
  );
}
