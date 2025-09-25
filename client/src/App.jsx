import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import { ThemeToggle } from "@/components/ThemeToggle";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import StudentDashboard from "@/pages/StudentDashboard";
import Progress from "@/pages/Progress";
import CourseViewer from "@/pages/CourseViewer";
import Whiteboard from "@/pages/Whiteboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/courses" component={Courses} />
      <Route path="/dashboard" component={StudentDashboard} />
      <Route path="/progress" component={Progress} />
      <Route path="/course/:id" component={CourseViewer} />
      <Route path="/whiteboard" component={Whiteboard} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="edusmart-theme">
        <TooltipProvider>
          <div className="min-h-screen bg-background font-sans antialiased">
            <Header />
            <main className="relative">
              <Router />
            </main>
            {/* Theme Toggle - Fixed Position */}
            <div className="fixed bottom-4 right-4 z-50">
              <ThemeToggle />
            </div>
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
