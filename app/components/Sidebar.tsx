import { Link } from "react-router"; // RRv7 uses 'react-router'
import { Button } from "~/components/ui/button";
import { LayoutDashboard, PenTool, Settings } from "lucide-react"; // Icons come with the RRv7 template usually

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-zinc-50/50 h-screen p-4 flex flex-col">
      <div className="mb-8 px-2">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900">WealthFlow</h1>
        <p className="text-xs text-zinc-500">Content Planner</p>
      </div>
      
      <nav className="space-y-1 flex-1">
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link to="/"><LayoutDashboard size={18} /> Dashboard</Link>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link to="/planner"><PenTool size={18} /> Content Planner</Link>
        </Button>
      </nav>

      <div className="mt-auto border-t pt-4">
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link to="/settings"><Settings size={18} /> Settings</Link>
        </Button>
      </div>
    </aside>
  );
}