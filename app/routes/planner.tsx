import type { Route } from "./+types/planner";
import { useTable } from "@refinedev/core";
import { CreatePostDialog } from "~/components/CreatePostDialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "~/components/ui/table";
import { Card, CardContent } from "~/components/ui/card";

export async function loader({}: Route.LoaderArgs) {
  return {};
}

export default function PlannerPage() {
  const { tableQuery } = useTable({
    resource: "posts",
    syncWithLocation: true,
  });

  // Extracting data safely
  const posts = tableQuery?.data?.data ?? [];
  const isLoading = tableQuery?.isLoading ?? true;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Content Planner</h1>
          <p className="text-zinc-500 text-sm">Organize and manage your content strategy.</p>
        </header>
        <CreatePostDialog />
      </div>

      {/* Main Table Card */}
      <Card className="border-zinc-200 shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50/50">
              <TableRow>
                <TableHead className="w-[50%]">Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right px-6">Category</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={3} className="h-32 text-center text-zinc-400 italic">
                    Fetching your content planner data...
                  </TableCell>
                </TableRow>
              ) : posts.length > 0 ? (
                posts.map((post: any) => (
                  <TableRow key={post?.id} className="hover:bg-zinc-50/50 transition-colors">
                    <TableCell className="font-medium">
                      {post?.title || "Untitled Post"}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 capitalize">
                        {post?.status || "Draft"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right px-6 text-zinc-500">
                      {post?.category?.title || "General"}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="h-32 text-center text-zinc-500">
                    No posts found. Start by clicking "New Post".
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}