
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Wallet,
  UserRoundPlus,
  TrendingUp,
  Palette,
} from "lucide-react";

export const navigation = [
  {
    label: "Home",
    path: "/",
    icon: LayoutDashboard,
    roles: ["producer", "editor"],
  },
  {
    label: "Projects",
    path: "/projects",
    icon: FolderKanban,
    roles: ["producer", "editor"],
  },
  {
    label: "Clients",
    path: "/clients",
    icon: Users,
    roles: ["producer", "editor"],
  },
  {
    label: "Finance",
    path: "/finance",
    icon: Wallet,
    roles: ["producer"],
  },
  {
    label: "Hiring",
    path: "/hiring",
    icon: UserRoundPlus,
    roles: ["producer"],
  },
  {
    label: "Sales",
    path: "/sales",
    icon: TrendingUp,
    roles: ["producer"],
  },
];

export const resourceNavigation = [
  {
    label: "Design system",
    path: "/design-system",
    icon: Palette,
    roles: ["producer", "editor"],
  },
];

export const roles = {
  producer: {
    name: "Riya Menon",
    initials: "RM",
    label: "Producer",
  },
  editor: {
    name: "Pranav Shah",
    initials: "PS",
    label: "Editor",
  },
};
