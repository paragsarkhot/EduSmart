import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bell, Search, Menu, User, BookOpen, BarChart3, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export default function Header({ onMenuClick, showMenuButton = false }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Left side: Logo + menu button */}
        <div className="flex items-center gap-4">
          {showMenuButton && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              data-testid="button-menu-toggle"
              className="lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">EduSmart</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link
            href="/courses"
            data-testid="link-courses"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location === "/courses" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Courses
          </Link>
          <Link
            href="/dashboard"
            data-testid="link-dashboard"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location === "/dashboard" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/progress"
            data-testid="link-progress"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location === "/progress" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Progress
          </Link>
          <Link
            href="/whiteboard"
            data-testid="link-whiteboard"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location === "/whiteboard" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Whiteboard
          </Link>
        </nav>

        {/* Right side: Search + Notifications + Profile */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Search hidden on small screens */}
          <div className="hidden md:flex items-center gap-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search courses..."
              className="w-40 lg:w-64 pl-10"
              data-testid="input-search"
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            data-testid="button-notifications"
          >
            <Bell className="h-4 w-4 lg:h-5 lg:w-5" />
            <Badge className="absolute -top-1 -right-1 h-3 w-3 lg:h-4 lg:w-4 rounded-full p-0 text-xs">
              2
            </Badge>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8" data-testid="avatar-user">
                  <AvatarImage src="" alt="Student" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuItem data-testid="menu-profile">
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-settings">
                <BarChart3 className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation (slide down) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background px-4 py-3 space-y-3">
          <div className="flex items-center gap-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search courses..."
              className="w-full pl-10"
              data-testid="input-search-mobile"
            />
          </div>
          <Link
            href="/courses"
            className={`block text-sm font-medium ${
              location === "/courses" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Courses
          </Link>
          <Link
            href="/dashboard"
            className={`block text-sm font-medium ${
              location === "/dashboard" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/progress"
            className={`block text-sm font-medium ${
              location === "/progress" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Progress
          </Link>
          <Link
            href="/whiteboard"
            className={`block text-sm font-medium ${
              location === "/whiteboard" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Whiteboard
          </Link>
        </div>
      )}
    </header>
  );
}
