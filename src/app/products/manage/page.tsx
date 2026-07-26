import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ManagedestinationsPage() {
  return (
    <div className="container pt-52 py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Manage destinations</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border border-dashed">
            <p className="text-muted-foreground text-lg">
              Product management table will be here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
