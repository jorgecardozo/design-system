import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Building2,
  CalendarIcon,
  Check,
  CheckCircle2,
  CheckIcon,
  ChevronDown,
  ChevronDownIcon,
  ChevronLeft,
  ChevronRight,
  ChevronRightIcon,
  ChevronsDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  ChevronUpIcon,
  Columns3,
  Download,
  Eye,
  EyeOff,
  FileText,
  FileUp,
  GripVertical,
  IdCard,
  Info,
  KeyRound,
  ListFilter,
  Loader2,
  LogOut,
  type LucideIcon,
  Menu,
  Moon,
  MoreHorizontal,
  Pencil,
  Phone,
  Pin,
  Plus,
  RotateCcw,
  Search,
  ShieldX,
  Store,
  Sun,
  ToggleLeft,
  Trash2,
  Upload,
  User,
  UserCog,
  UserRoundCog,
  Users,
  X,
} from "lucide-react";
import powerSvg from "@/assets/icons/power.svg?raw";
import userSvg from "@/assets/icons/user.svg?raw";
import { Typography } from "@/components/design-system/typography";

const meta = {
  title: "Foundations/Icons",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Every lucide-react icon actually imported somewhere in crudita-frontend
// (grepped from the real app, not lucide's full 1500+ catalog -- that's
// lucide.dev's job, not this page's). Two import names can point at the
// same glyph (Check/CheckIcon, lucide-react's own disambiguation
// convention) -- both are kept here because both are genuinely in use,
// under the name whoever wrote that call site actually typed.
const LUCIDE_ICONS: Record<string, LucideIcon> = {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Building2,
  CalendarIcon,
  Check,
  CheckCircle2,
  CheckIcon,
  ChevronDown,
  ChevronDownIcon,
  ChevronLeft,
  ChevronRight,
  ChevronRightIcon,
  ChevronsDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  ChevronUpIcon,
  Columns3,
  Download,
  Eye,
  EyeOff,
  FileText,
  FileUp,
  GripVertical,
  IdCard,
  Info,
  KeyRound,
  ListFilter,
  Loader2,
  LogOut,
  Menu,
  Moon,
  MoreHorizontal,
  Pencil,
  Phone,
  Pin,
  Plus,
  RotateCcw,
  Search,
  ShieldX,
  Store,
  Sun,
  ToggleLeft,
  Trash2,
  Upload,
  User,
  UserCog,
  UserRoundCog,
  Users,
  X,
};

function IconTile({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border p-3">
      <div className="flex size-9 items-center justify-center text-foreground">
        {children}
      </div>
      <Typography variant="caption" className="break-all text-center font-mono">
        {name}
      </Typography>
    </div>
  );
}

export const Lucide: Story = {
  render: () => (
    <div>
      <Typography variant="body2" className="mb-4 text-muted-foreground">
        Every lucide-react icon currently imported somewhere in the app --
        <code className="mx-1 rounded bg-muted px-1 py-0.5 font-mono text-xs">
          import {"{"} Name {"}"} from "lucide-react"
        </code>
        . Check here before reaching for a new one; lucide almost certainly
        already has it under a slightly different name.
      </Typography>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
        {Object.entries(LUCIDE_ICONS).map(([name, Icon]) => (
          <IconTile key={name} name={name}>
            <Icon className="size-5" />
          </IconTile>
        ))}
      </div>
    </div>
  ),
};

/** The app's two hand-drawn SVGs that aren't from lucide -- both in
 * src/assets/icons/, both currently used at a fixed pixel size rather
 * than a Tailwind size-* class (user.svg in the NavBar avatar fallback,
 * power.svg for the logout action). Rendered here via Vite's `?raw`
 * import + dangerouslySetInnerHTML, the simplest way to preview a raw SVG
 * string without adding an SVGR build step this project doesn't have. */
export const CustomSvgs: Story = {
  render: () => (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
      {/* Trusted, build-time SVG source files, not user input. */}
      <IconTile name="user.svg">
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted, build-time SVG source file, not user input */}
        <div className="size-5" dangerouslySetInnerHTML={{ __html: userSvg }} />
      </IconTile>
      <IconTile name="power.svg">
        <div
          className="size-5"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted, build-time SVG source file, not user input
          dangerouslySetInnerHTML={{ __html: powerSvg }}
        />
      </IconTile>
    </div>
  ),
};
