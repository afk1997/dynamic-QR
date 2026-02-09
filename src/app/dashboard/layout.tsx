import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/navbar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar email={user?.email} />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
