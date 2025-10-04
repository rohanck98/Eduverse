
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Mock data for user activities. In a real app, this would come from a database.
const userActivities = [
  { id: 1, userName: "Alice", activity: "Completed 'Skeletal System' Quiz", score: "90%", date: "2024-07-30" },
  { id: 2, userName: "Bob", activity: "Viewed 'Solar System' model", score: "-", date: "2024-07-30" },
  { id: 3, userName: "Alice", activity: "Viewed 'Muscular System' model", score: "-", date: "2024-07-29" },
  { id: 4, userName: "Charlie", activity: "Registered", score: "-", date: "2024-07-29" },
  { id: 5, userName: "Bob", activity: "Completed 'Solar System' Quiz", score: "75%", date: "2024-07-28" },
];

export default function AdminPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>User Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userActivities.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell className="font-medium">{activity.userName}</TableCell>
                      <TableCell>{activity.activity}</TableCell>
                      <TableCell>
                        <Badge variant={activity.score.includes('%') ? 'default' : 'outline'}>
                            {activity.score}
                        </Badge>
                      </TableCell>
                      <TableCell>{activity.date}</TableCell>
                       <TableCell>
                        {/* Action buttons would go here */}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
