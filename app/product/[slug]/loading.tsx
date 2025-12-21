import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Loading() {
  return (
    <main className="container max-w-7xl mx-auto p-4">
      <Card className="shadow-none border border-gray-100">
        <CardContent className="p-6 space-y-5">
          {/* Title */}
          <div className="h-8 w-2/3 rounded-md bg-muted animate-pulse" />

          {/* Price + Category */}
          <div className="flex items-center gap-3">
            <div className="h-6 w-24 rounded-md bg-muted animate-pulse" />
            <div className="h-6 w-20 rounded-full bg-muted animate-pulse" />
          </div>

          <Separator className="my-4" />

          {/* Description */}
          <div className="space-y-3">
            <div className="h-5 w-32  rounded-md bg-muted animate-pulse" />
            <div className="h-5 w-1/3 rounded-md bg-muted animate-pulse" />
            <div className="h-5 w-1/3 rounded-md bg-muted animate-pulse" />
            <div className="h-5 w-1/3 rounded-md bg-muted animate-pulse" />
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
