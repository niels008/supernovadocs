import React from "react";
import {
  ChevronLeft,
  Settings,
  Plus,
  User,
  Trash2,
  Edit2,
  Home,
  Info,
  HelpCircle,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { SearchField } from "./search-field";
import { PageHeader } from "./page-header";
import { Tooltip } from "./ui/tooltip";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { toast } from "sonner";
import { useLanguage } from "../contexts/language-context";

// API utility functions
const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3d79fc42`;

const apiRequest = async (
  endpoint: string,
  options: RequestInit = {},
) => {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || "Request failed");
  }

  return response.json();
};

/**
 * Reusable Button component adhering to Youforce Design System (YDS)
 * Based on guidelines/UI/Button_standard_confirmatory.json
 */
interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "default";
  size?: "small" | "large";
  icon?: React.ReactNode;
}

const Button = ({
  children,
  variant = "default",
  size = "small",
  icon,
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center font-['Open_Sans'] rounded-[var(--radius-button)] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  const sizeStyles = {
    small:
      "h-[var(--dimension-small)] px-[var(--padding-lg)] gap-[var(--padding-sm)] text-[14px]",
    large:
      "h-[var(--dimension-large)] px-[var(--padding-lg)] gap-[var(--padding-sm)] text-[14px]",
  };

  const variantStyles = {
    // Primary button matching buttonprimary.json specs
    primary:
      "bg-[var(--theme-button-confirmatory-primary-surface-enabled)] text-[var(--theme-button-confirmatory-primary-text-default)] border border-[var(--theme-button-confirmatory-primary-border-enabled)] font-normal shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]",
    // Outlined with primary color, transparent background
    secondary:
      "bg-transparent text-[var(--theme-ref-text-emphasis)] border-2 border-[var(--theme-ref-border-primary-enabled)] hover:bg-[var(--theme-ref-fill-default-hover)] font-bold shadow-sm",
    // Text-only, no border, using primary color
    tertiary:
      "bg-transparent text-[var(--theme-ref-text-emphasis)] shadow-none hover:underline px-0 border-none font-bold",
    // Default style from JSON: white fill, grey stroke
    default:
      "bg-[var(--theme-ref-fill-default-enabled)] text-[var(--theme-ref-text-default)] border border-[var(--theme-ref-border-default-enabled)] hover:bg-[var(--theme-ref-fill-default-hover)] font-bold shadow-sm",
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};

type Level = string;

interface Employee {
  id: string;
  name: string;
  role: string;
  performanceIndex: number; // 0, 1, 2 - maps to colLabels
  potentialIndex: number; // 0, 1, 2 - maps to rowLabels
  initials: string;
  color: string;
  avatarUrl?: string;
}

interface GridCell {
  name: string;
  description: string;
}

interface DashboardConfig {
  rows: number;
  cols: number;
  xAxisLabel: string;
  yAxisLabel: string;
  colLabels: string[];
  rowLabels: string[];
  gridCells: GridCell[];
}

interface TalentDashboardProps {
  config: DashboardConfig;
  onSettingsClick: () => void;
}

const GENERATED_EMPLOYEES: Employee[] = [
  // Performance: Laag, Potential: Laag (bottom-left) - 3 people
  {
    id: "1",
    name: "Wyatt Keijzer",
    role: "Junior Designer",
    performanceIndex: 0,
    potentialIndex: 0,
    initials: "WK",
    color: "#1482cc",
  },
  {
    id: "2",
    name: "Megan Vermeer",
    role: "Stagiair",
    performanceIndex: 0,
    potentialIndex: 0,
    initials: "MV",
    color: "#ca7900",
    avatarUrl:
      "https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHBvcmRyYWl0JTIwb2ZmaWNlfGVufDF8fHx8MTc3Mzc1Mjc5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "3",
    name: "Elias Wolters",
    role: "Stagiair",
    performanceIndex: 0,
    potentialIndex: 0,
    initials: "EW",
    color: "#2d7048",
  },

  // Performance: Laag, Potential: Gemiddeld (middle-left) - 3 people
  {
    id: "4",
    name: "Sarah de Jong",
    role: "Junior Ontwikkelaar",
    performanceIndex: 0,
    potentialIndex: 1,
    initials: "SJ",
    color: "#cc334c",
    avatarUrl:
      "https://images.unsplash.com/photo-1641808895769-29e63aa2f066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIweG91bmclMjB3b21hbnxlbnwxfHx8fDE3NzM3NTc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "5",
    name: "David Bakker",
    role: "Trainee",
    performanceIndex: 0,
    potentialIndex: 1,
    initials: "DB",
    color: "#2d7048",
  },
  {
    id: "6",
    name: "Lars van den Berg",
    role: "Junior Analist",
    performanceIndex: 0,
    potentialIndex: 1,
    initials: "LB",
    color: "#1482cc",
    avatarUrl:
      "https://images.unsplash.com/photo-1758876204244-930299843f07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGBhbiUyMG9mZmljZXxlbnwxfHx8fDE3NzM3NTc3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },

  // Performance: Laag, Potential: Hoog (top-left) - 3 people
  {
    id: "7",
    name: "Sophie Visser",
    role: "Talentvolle Starter",
    performanceIndex: 0,
    potentialIndex: 2,
    initials: "SV",
    color: "#6154a5",
    avatarUrl:
      "https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwb2ZmaWNlfGVufDF8fHx8MTc3Mzc1Mjc5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "8",
    name: "Bram Mulder",
    role: "High Potential Trainee",
    performanceIndex: 0,
    potentialIndex: 2,
    initials: "BM",
    color: "#1482cc",
  },
  {
    id: "24",
    name: "Mees Brouwer",
    role: "Architect",
    performanceIndex: 0,
    potentialIndex: 2,
    initials: "MB",
    color: "#ca7900",
  },

  // Performance: Gemiddeld, Potential: Laag (bottom-middle) - 3 people
  {
    id: "9",
    name: "Emma Smit",
    role: "Medewerker",
    performanceIndex: 1,
    potentialIndex: 0,
    initials: "ES",
    color: "#ca7900",
    avatarUrl:
      "https://images.unsplash.com/photo-1752649935693-82ec81b7c1bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwd29ya3BsYWNlfGVufDF8fHx8MTc3Mzc1Nzc3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "10",
    name: "Daan Jansen",
    role: "Support Medewerker",
    performanceIndex: 1,
    potentialIndex: 0,
    initials: "DJ",
    color: "#cc334c",
    avatarUrl:
      "https://images.unsplash.com/photo-1762522927402-f390672558d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBoZWFkc2hvdCUyMG1hbGUlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczNjkwMDIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "11",
    name: "Julia de Wit",
    role: "Administratief Medewerker",
    performanceIndex: 1,
    potentialIndex: 0,
    initials: "JW",
    color: "#2d7048",
    avatarUrl:
      "https://images.unsplash.com/photo-1758598306913-5cd682b9e53b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzd29tYW58ZW58MXx8fHwxNzczNzU3NzcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },

  // Performance: Gemiddeld, Potential: Gemiddeld (middle-middle) - 2 people
  {
    id: "12",
    name: "Thijs Meyer",
    role: "Developer",
    performanceIndex: 1,
    potentialIndex: 1,
    initials: "TM",
    color: "#1482cc",
  },
  {
    id: "13",
    name: "Lisa Bak",
    role: "HR Manager",
    performanceIndex: 1,
    potentialIndex: 1,
    initials: "LB",
    color: "#6154a5",
  },

  // Performance: Gemiddeld, Potential: Hoog (top-middle) - 3 people
  {
    id: "14",
    name: "Milan Vos",
    role: "Sales Medewerker",
    performanceIndex: 1,
    potentialIndex: 2,
    initials: "MV",
    color: "#ca7900",
    avatarUrl:
      "https://images.unsplash.com/photo-1652471943570-f3590a4e52ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhlYWRzaG90JTIwbWFuJTIwc3VpdHxlbnwxfHx8fDE3NzM3NTc3NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "15",
    name: "Tess Bosch",
    role: "Content Specialist",
    performanceIndex: 1,
    potentialIndex: 2,
    initials: "TB",
    color: "#cc334c",
  },
  {
    id: "16",
    name: "Sem Dekker",
    role: "Data Analist",
    performanceIndex: 1,
    potentialIndex: 2,
    initials: "SD",
    color: "#2d7048",
    avatarUrl:
      "https://images.unsplash.com/photo-1644269444230-c6d1f2722e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBwb3J0cmFpdCUyMG1hbGUlMjBlbXBsb3llZXxlbnwxfHx8fDE3NzM3NTc3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },

  // Performance: Hoog, Potential: Laag (bottom-right) - 3 people
  {
    id: "17",
    name: "Zoë van Dijk",
    role: "Specialist",
    performanceIndex: 2,
    potentialIndex: 0,
    initials: "ZD",
    color: "#1482cc",
  },
  {
    id: "18",
    name: "Jesse van Leeuwen",
    role: "Expert Medewerker",
    performanceIndex: 2,
    potentialIndex: 0,
    initials: "JL",
    color: "#6154a5",
  },
  {
    id: "19",
    name: "Noa Groot",
    role: "Senior Specialist",
    performanceIndex: 2,
    potentialIndex: 0,
    initials: "NG",
    color: "#ca7900",
  },

  // Performance: Hoog, Potential: Gemiddeld (middle-right) - 2 people
  {
    id: "20",
    name: "Levi Schouten",
    role: "Senior Developer",
    performanceIndex: 2,
    potentialIndex: 1,
    initials: "LS",
    color: "#cc334c",
  },
  {
    id: "21",
    name: "Eva van Dam",
    role: "Senior Consultant",
    performanceIndex: 2,
    potentialIndex: 1,
    initials: "ED",
    color: "#2d7048",
  },

  // Performance: Hoog, Potential: Hoog (top-right) - 3 people
  {
    id: "22",
    name: "Luuk Willems",
    role: "Teamlead",
    performanceIndex: 2,
    potentialIndex: 2,
    initials: "LW",
    color: "#1482cc",
    avatarUrl:
      "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIwbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MzY0NjMyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "23",
    name: "Mila Smits",
    role: "Scrum Master",
    performanceIndex: 2,
    potentialIndex: 2,
    initials: "MS",
    color: "#6154a5",
  },
  {
    id: "25",
    name: "Anna Jansen",
    role: "Product Owner",
    performanceIndex: 2,
    potentialIndex: 2,
    initials: "AJ",
    color: "#2d7048",
  },
];

const AvatarWithTooltip = ({
  emp,
  onEdit,
}: {
  emp: Employee;
  onEdit: (e: React.MouseEvent) => void;
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <Tooltip
      content={
        <div className="space-y-0.5">
          <h4 className="text-[14px] font-bold text-[var(--theme-ref-text-default)] font-['Open_Sans'] whitespace-nowrap">
            {emp.name}
          </h4>
          <p className="text-[12px] font-medium text-[var(--theme-ref-text-secondary)] font-['Open_Sans'] whitespace-nowrap">
            {emp.role}
          </p>
        </div>
      }
    >
      <div
        onClick={onEdit}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`w-9 h-9 rounded-full flex items-center justify-center text-[var(--theme-ref-text-secondary)] text-[10px] font-bold shadow-sm ring-2 ring-[var(--theme-ref-fill-default-enabled)] transition-all cursor-pointer relative z-10 overflow-hidden ${
          isHovered
            ? "ring-offset-2 ring-[var(--theme-ref-text-emphasis)] scale-110"
            : ""
        } ${emp.avatarUrl ? "" : "bg-[var(--theme-ref-fill-default-muted)]"}`}
      >
        {emp.avatarUrl ? (
          <img
            src={emp.avatarUrl}
            alt={emp.name}
            className="w-full h-full object-cover"
          />
        ) : (
          emp.initials
        )}
      </div>
    </Tooltip>
  );
};

export const TalentDashboard = ({
  config,
  onSettingsClick,
}: TalentDashboardProps) => {
  const { t } = useLanguage();
  const [employees, setEmployees] = React.useState<Employee[]>(
    [],
  );
  const [search, setSearch] = React.useState("");
  const [selectedEmployeeId, setSelectedEmployeeId] =
    React.useState<string | null>(null);
  const [editingEmployee, setEditingEmployee] =
    React.useState<Employee | null>(null);
  const [isAdding, setIsAdding] = React.useState(false);
  const [overviewCell, setOverviewCell] = React.useState<{
    perf: Level;
    pot: Level;
    name: string;
  } | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const sidebarRefs = React.useRef<{
    [key: string]: HTMLDivElement | null;
  }>({});

  // Load employees from database on mount
  React.useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setIsLoading(true);
        console.log(
          "Attempting to fetch employees from database...",
        );
        const data = await apiRequest("/employees");
        console.log(
          "Successfully fetched employees:",
          data.length,
        );
        setEmployees(data);
      } catch (error) {
        console.error(
          "Failed to fetch employees from database:",
          error,
        );
        console.log("Using fallback local employee data");
        // Fallback to local generated employees if database fetch fails
        setEmployees(GENERATED_EMPLOYEES);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.role.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelectEmployeeFromGrid = (emp: Employee) => {
    setSelectedEmployeeId(emp.id);
    // Scroll to the person in the sidebar
    setTimeout(() => {
      const element = sidebarRefs.current[emp.id];
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 100);
  };

  const getEmployeesInCell = (
    perfIdx: number,
    potIdx: number,
  ) => {
    // Use indices directly to match employee positions
    return employees.filter(
      (e) =>
        e.performanceIndex === perfIdx &&
        e.potentialIndex === potIdx,
    );
  };

  const handleAddEmployee = async (
    newEmp: Omit<Employee, "id">,
  ) => {
    try {
      const id = Date.now().toString();
      const employee = { ...newEmp, id };

      // Save to database
      await apiRequest("/employees", {
        method: "POST",
        body: JSON.stringify(employee),
      });

      // Update local state
      setEmployees((prev) => [...prev, employee]);
      setIsAdding(false);
      toast.success("Medewerker toegevoegd!");
    } catch (error) {
      console.error(
        "Failed to add employee to database:",
        error,
      );
      toast.error(t("employee.addError"));
    }
  };

  const handleUpdateEmployee = async (
    updatedEmployee: Employee,
  ) => {
    try {
      // Update in database
      await apiRequest(`/employees/${updatedEmployee.id}`, {
        method: "PUT",
        body: JSON.stringify(updatedEmployee),
      });

      // Update local state
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === updatedEmployee.id ? updatedEmployee : e,
        ),
      );
      setEditingEmployee(null);
      toast.success(t("employee.updated"));
    } catch (error) {
      console.error(
        "Failed to update employee in database:",
        error,
      );
      toast.error(t("employee.updateError"));
    }
  };

  const handleResetEmployeeData = async (id: string) => {
    try {
      // Find the employee
      const employee = employees.find((e) => e.id === id);
      if (!employee) return;

      // Reset performance and potential indices to -1 (will display as "-")
      const resetEmployee = {
        ...employee,
        performanceIndex: -1,
        potentialIndex: -1,
      };

      // Update in database
      await apiRequest(`/employees/${id}`, {
        method: "PUT",
        body: JSON.stringify(resetEmployee),
      });

      // Update local state
      setEmployees((prev) =>
        prev.map((e) => (e.id === id ? resetEmployee : e)),
      );

      // Show success toast
      toast.success(employee.name, {
        description: "Data is gereset",
      });
    } catch (error) {
      console.error(
        "Failed to reset employee data in database:",
        error,
      );
      toast.error("Fout bij resetten", {
        description:
          "Er is een fout opgetreden bij het resetten van de medewerker data.",
      });
    }
  };

  const handleDeleteEmployee = async (id: string) => {
    try {
      // Delete from database
      await apiRequest(`/employees/${id}`, {
        method: "DELETE",
      });

      // Update local state
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      if (editingEmployee?.id === id) setEditingEmployee(null);
      toast.success("Medewerker verwijderd!");
    } catch (error) {
      console.error(
        "Failed to delete employee from database:",
        error,
      );
      alert(
        "Er is een fout opgetreden bij het verwijderen van de medewerker.",
      );
    }
  };

  const getCellBgColor = (colIdx: number, rowIdx: number) => {
    const colProgress = colIdx / (config.cols - 1 || 1);
    const rowProgress =
      (config.rows - 1 - rowIdx) / (config.rows - 1 || 1);
    const totalProgress = (colProgress + rowProgress) / 2;

    if (totalProgress > 0.7)
      return "bg-[var(--theme-ref-fill-success-weak)]";
    if (totalProgress < 0.3)
      return "bg-[var(--theme-ref-fill-error-weak)]";
    return "bg-[var(--theme-ref-fill-default-enabled)]";
  };

  const getCellBorderColor = (
    colIdx: number,
    rowIdx: number,
  ) => {
    const colProgress = colIdx / (config.cols - 1 || 1);
    const rowProgress =
      (config.rows - 1 - rowIdx) / (config.rows - 1 || 1);
    const totalProgress = (colProgress + rowProgress) / 2;

    if (totalProgress > 0.7)
      return "border-[var(--theme-ref-border-success-moderate)]";
    if (totalProgress < 0.3)
      return "border-[var(--theme-ref-border-error-moderate)]";
    return "border-[var(--theme-ref-border-moderate)]";
  };

  return (
    <div className="bg-[var(--theme-ref-fill-default-muted)] font-['Open_Sans',sans-serif]">
      <main className="max-w-[1600px] mx-auto px-[0px] py-[40px] mx-[714px] my-[0px]">
        <PageHeader
          title={t("dashboard.title")}
          variant="uppercase"
        />

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-10">
          {/* Matrix Card */}
          <div className="flex bg-[var(--theme-ref-fill-default-enabled)] rounded-[var(--radius-card)] shadow-elevation-sm border border-[var(--theme-ref-border-moderate)] relative overflow-visible p-[24px]">
            <div className="flex flex-1 relative px-[0px] pt-[32px] pb-[0px]">
              <div className="absolute top-0 left-24 right-10 text-center text-xs font-bold text-[var(--theme-ref-text-secondary)] uppercase tracking-[0.2em]">
                {config.xAxisLabel}
              </div>
              <div className="absolute left-0 top-14 bottom-10 flex items-center justify-center [writing-mode:vertical-lr] text-xs font-bold text-[var(--theme-ref-text-secondary)] uppercase tracking-[0.2em] w-2">
                {config.yAxisLabel}
              </div>

              <div
                className="grid gap-4 ml-6 w-full"
                style={{
                  gridTemplateColumns: `100px repeat(${config.cols}, 1fr)`,
                  gridTemplateRows: `48px repeat(${config.rows}, auto)`,
                }}
              >
                <div />
                {config.colLabels.map((label) => (
                  <div
                    key={label}
                    className="flex items-center justify-center bg-[var(--theme-ref-fill-default-muted)] rounded-md text-xs font-bold text-[var(--theme-ref-text-secondary)]"
                  >
                    {label}
                  </div>
                ))}

                {config.rowLabels.map((pot, rowIdx) => (
                  <div
                    key={pot}
                    style={{ display: "contents" }}
                  >
                    <div className="flex items-center justify-center bg-[var(--theme-ref-fill-default-muted)] rounded-md text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                      {pot}
                    </div>
                    {config.colLabels.map((perf, colIdx) => {
                      const cellEmployees = getEmployeesInCell(
                        colIdx,
                        rowIdx,
                      );
                      const displayEmployees =
                        cellEmployees.slice(0, 12);
                      const cellIndex =
                        rowIdx * config.cols + colIdx;
                      const cellConfig = config.gridCells[
                        cellIndex
                      ] || { name: "", description: "" };

                      return (
                        <div
                          key={`${perf}-${pot}`}
                          onClick={() =>
                            setOverviewCell({
                              perf,
                              pot,
                              name: cellConfig.name,
                            })
                          }
                          className="bg-[var(--theme-ref-fill-default-enabled)] border-2 border-[var(--theme-ref-border-moderate)] rounded-xl p-5 transition-all hover:shadow-lg cursor-pointer flex flex-col group relative"
                        >
                          {/* Cell Header with Category Name and Info */}
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex flex-col gap-1">
                              <h3 className="text-xs font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)] leading-tight max-w-[120px]">
                                {cellConfig.name}
                              </h3>
                            </div>

                            {/* Hoverable Info Tooltip */}
                            {cellConfig.description && (
                              <Tooltip
                                title={t(
                                  "dashboard.explanation",
                                )}
                                icon={<HelpCircle size={16} />}
                                content={
                                  <p className="text-sm text-[var(--theme-ref-text-default)] leading-relaxed font-bold max-w-[200px]">
                                    {cellConfig.description}
                                  </p>
                                }
                              >
                                <div className="p-1.5 rounded-full hover:bg-[var(--theme-ref-fill-default-enabled)] text-[var(--theme-ref-text-secondary)] transition-colors">
                                  <Info size={14} />
                                </div>
                              </Tooltip>
                            )}
                          </div>

                          {/* Employee Avatars */}
                          <div className="flex-1">
                            <div className="grid grid-cols-4 gap-2">
                              {displayEmployees.map((emp) => (
                                <AvatarWithTooltip
                                  key={emp.id}
                                  emp={emp}
                                  onEdit={(e) => {
                                    e.stopPropagation();
                                    handleSelectEmployeeFromGrid(
                                      emp,
                                    );
                                  }}
                                />
                              ))}
                            </div>
                            {cellEmployees.length > 12 && (
                              <div className="mt-3 text-[10px] text-[var(--theme-ref-text-secondary)] font-bold bg-[var(--theme-ref-fill-default-muted)] inline-block px-2 py-0.5 rounded-full border border-[var(--theme-ref-border-moderate)]">
                                + {cellEmployees.length - 12}{" "}
                                meer...
                              </div>
                            )}
                          </div>

                          {/* Cell Footer */}
                          {cellEmployees.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-[var(--theme-ref-border-moderate)] flex items-center justify-between">
                              <Button
                                variant="tertiary"
                                size="small"
                                className="!shadow-none"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOverviewCell({
                                    perf,
                                    pot,
                                    name: cellConfig.name,
                                  });
                                }}
                              >
                                Overzicht
                              </Button>
                              <div className="size-6 rounded-full bg-[var(--theme-ref-fill-primary-enabled)] flex items-center justify-center text-[var(--theme-ref-text-inverse)] text-[10px] font-bold shadow-sm">
                                {cellEmployees.length}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Card */}
          <div className="bg-[var(--theme-ref-fill-default-enabled)] rounded-[var(--radius-card)] shadow-elevation-sm border border-[var(--theme-ref-border-moderate)] flex flex-col max-h-[calc(100vh-280px)]">
            <div className="p-8 border-b border-[var(--theme-ref-border-moderate)] space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)]">
                  {t("dashboard.employeeList")} (
                  {filteredEmployees.length})
                </h3>
              </div>
              <SearchField
                fullWidth
                placeholder={t("dashboard.searchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {filteredEmployees.map((emp) => {
                const isSelected =
                  selectedEmployeeId === emp.id;

                // Get current labels from indices
                const performanceLabel =
                  config.colLabels[emp.performanceIndex] || t('common.clickToSet');
                const potentialLabel =
                  config.rowLabels[emp.potentialIndex] || t('common.clickToSet');
                const hasValidPerformance =
                  emp.performanceIndex >= 0 &&
                  emp.performanceIndex <
                    config.colLabels.length;
                const hasValidPotential =
                  emp.potentialIndex >= 0 &&
                  emp.potentialIndex < config.rowLabels.length;

                return (
                  <div
                    key={emp.id}
                    ref={(el) =>
                      (sidebarRefs.current[emp.id] = el)
                    }
                    onClick={() =>
                      setEditingEmployee(emp)
                    }
                    className={`
                      relative bg-[var(--theme-ref-fill-default-enabled)] border-2 rounded-xl p-4 transition-all duration-200 cursor-pointer group
                      ${
                        isSelected
                          ? "border-[var(--theme-ref-border-default-hover)] bg-[var(--theme-ref-fill-info-weak)] shadow-sm"
                          : "border-[var(--theme-ref-border-moderate)] hover:bg-[var(--theme-ref-fill-default-muted)]"
                      }
                    `}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="min-w-0">
                        <h4 className="text-[14px] font-bold text-[var(--theme-ref-text-default)] truncate">
                          {emp.name}
                        </h4>
                        <p className="text-[12px] font-medium text-[var(--theme-ref-text-secondary)]">
                          {emp.role}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleResetEmployeeData(emp.id);
                          }}
                          className="p-1.5 hover:bg-[var(--theme-ref-fill-error-weak)] rounded-md text-[var(--theme-ref-text-secondary)] hover:text-[var(--theme-ref-text-error-moderate)] transition-colors"
                          title="Reset data"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div
                        className={`flex-1 rounded-md p-2 ${hasValidPerformance ? "bg-[var(--theme-ref-fill-success-weak)] border border-[var(--theme-ref-border-success-moderate)]" : "bg-[var(--theme-ref-fill-default-muted)] border border-dashed border-[var(--theme-ref-border-moderate)]"}`}
                      >
                        <p className="text-[10px] font-bold text-[var(--theme-ref-text-secondary)] mb-0.5">
                          {t("dialog.performanceLabel")}:
                        </p>
                        <p
                          className={`text-[11px] font-bold ${hasValidPerformance ? "text-[var(--theme-ref-text-success-moderate)]" : "text-[var(--theme-ref-text-secondary)] italic"}`}
                        >
                          {performanceLabel}
                        </p>
                      </div>
                      <div
                        className={`flex-1 rounded-md p-2 ${hasValidPotential ? "bg-[var(--theme-ref-fill-info-weak)] border border-[var(--theme-ref-border-info-moderate)]" : "bg-[var(--theme-ref-fill-default-muted)] border border-dashed border-[var(--theme-ref-border-moderate)]"}`}
                      >
                        <p className="text-[10px] font-bold text-[var(--theme-ref-text-secondary)] mb-0.5">
                          {t("dialog.potentialLabel")}:
                        </p>
                        <p
                          className={`text-[11px] font-bold ${hasValidPotential ? "text-[var(--theme-ref-text-emphasis)]" : "text-[var(--theme-ref-text-secondary)] italic"}`}
                        >
                          {potentialLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {editingEmployee && (
        <EditEmployeeModal
          employee={editingEmployee}
          config={config}
          onSave={handleUpdateEmployee}
          onClose={() => setEditingEmployee(null)}
        />
      )}
      {isAdding && (
        <AddEmployeeModal
          config={config}
          onSave={handleAddEmployee}
          onClose={() => setIsAdding(false)}
        />
      )}
      {overviewCell && (
        <CellOverviewModal
          cellName={overviewCell.name}
          perf={overviewCell.perf}
          pot={overviewCell.pot}
          employees={getEmployeesInCell(
            config.colLabels.indexOf(overviewCell.perf),
            config.rowLabels.indexOf(overviewCell.pot),
          )}
          config={config}
          onClose={() => setOverviewCell(null)}
          onEditEmployee={(emp) => {
            setOverviewCell(null);
            handleSelectEmployeeFromGrid(emp);
          }}
        />
      )}
    </div>
  );
};

const CellOverviewModal = ({
  cellName,
  perf,
  pot,
  employees,
  config,
  onClose,
  onEditEmployee,
}: {
  cellName: string;
  perf: string;
  pot: string;
  employees: Employee[];
  config: DashboardConfig;
  onClose: () => void;
  onEditEmployee: (emp: Employee) => void;
}) => {
  const { t } = useLanguage();

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogContent className="!max-w-[90vw] !w-[700px] p-0 overflow-hidden border border-[var(--theme-ref-border-moderate)] rounded-2xl bg-[var(--theme-ref-fill-default-enabled)] shadow-xl">
        <DialogHeader className="px-8 pt-8 pb-6 flex flex-row items-start justify-between border-none">
          <div>
            <DialogTitle className="text-lg font-['Open_Sans'] font-semibold text-[var(--theme-ref-text-default)]">
              {cellName || t("dashboard.categoryOverview")}
            </DialogTitle>
          </div>
        </DialogHeader>
        <DialogDescription className="sr-only">
          {t("dashboard.viewAllInCategory")}
        </DialogDescription>

        <div className="px-8 pb-8 bg-[var(--theme-ref-fill-default-enabled)]">
          <div className="border border-[var(--theme-ref-border-moderate)] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--theme-ref-fill-default-muted)] border-b border-[var(--theme-ref-border-moderate)]">
                <tr>
                  <th className="text-left px-6 py-4 text-[var(--theme-ref-text-default)] font-['Open_Sans'] font-semibold text-sm tracking-wide">
                    {t("common.name")}
                  </th>
                  <th className="text-left px-6 py-4 text-[var(--theme-ref-text-default)] font-['Open_Sans'] font-semibold text-sm tracking-wide">
                    {t("common.role")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-ref-border-moderate)]">
                {employees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="group hover:bg-[var(--theme-ref-fill-default-muted)] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="text-base font-bold text-[var(--theme-ref-text-secondary)] font-['Open_Sans']">
                        {emp.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[var(--theme-ref-text-secondary)] font-medium font-['Open_Sans']">
                        {emp.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-8">
            <Button
              variant="primary"
              size="small"
              onClick={onClose}
              className="px-8"
            >
              {t("common.back")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const AddEmployeeModal = ({
  config,
  onSave,
  onClose,
}: {
  config: DashboardConfig;
  onSave: (emp: Omit<Employee, "id">) => void;
  onClose: () => void;
}) => {
  const { t } = useLanguage();
  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState("");
  const [perfIndex, setPerfIndex] = React.useState(0);
  const [potIndex, setPotIndex] = React.useState(0);

  const randomColor = React.useMemo(() => {
    const colors = [
      "#1482cc",
      "#6154a5",
      "#ca7900",
      "#cc334c",
      "#2d7048",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }, []);

  const initials = React.useMemo(() => {
    if (!name) return "";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }, [name]);

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogContent className="!max-w-[600px] p-0 overflow-hidden border border-[var(--theme-ref-border-moderate)] rounded-2xl bg-[var(--theme-ref-fill-default-enabled)] shadow-xl">
        <DialogHeader className="px-8 pt-8 pb-6 flex flex-row items-start justify-between border-none">
          <div>
            <DialogTitle className="text-lg font-['Open_Sans'] font-semibold text-[var(--theme-ref-text-default)]">
              {t("employee.add")}
            </DialogTitle>
          </div>
        </DialogHeader>
        <DialogDescription className="sr-only">
          {t("employee.addDescription")}
        </DialogDescription>

        <div className="px-8 pb-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                {t("dialog.nameLabel")}
              </label>
              <input
                type="text"
                className="w-full h-12 px-4 bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--theme-ref-border-default-hover)] text-[var(--theme-ref-text-default)]"
                placeholder={t("dialog.namePlaceholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                {t("dialog.roleLabel")}
              </label>
              <input
                type="text"
                className="w-full h-12 px-4 bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg text-sm outline-none focus:ring-2 focus:ring-[var(--theme-ref-border-default-hover)] text-[var(--theme-ref-text-default)]"
                placeholder={t("dialog.rolePlaceholder")}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                {config.xAxisLabel}
              </label>
              <Select
                value={perfIndex.toString()}
                onValueChange={(v) => setPerfIndex(parseInt(v))}
              >
                <SelectTrigger className="h-12 text-sm bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)] text-[var(--theme-ref-text-default)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)]">
                  {config.colLabels.map((l, i) => (
                    <SelectItem
                      key={i}
                      value={i.toString()}
                      className="text-[var(--theme-ref-text-default)]"
                    >
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                {config.yAxisLabel}
              </label>
              <Select
                value={potIndex.toString()}
                onValueChange={(v) => setPotIndex(parseInt(v))}
              >
                <SelectTrigger className="h-12 text-sm bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)] text-[var(--theme-ref-text-default)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)]">
                  {config.rowLabels.map((l, i) => (
                    <SelectItem
                      key={i}
                      value={i.toString()}
                      className="text-[var(--theme-ref-text-default)]"
                    >
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="default"
              size="small"
              onClick={onClose}
            >
              {t("common.cancel")}
            </Button>
            <Button
              variant="primary"
              size="small"
              disabled={!name || !role}
              onClick={() =>
                onSave({
                  name,
                  role,
                  performanceIndex: perfIndex,
                  potentialIndex: potIndex,
                  initials,
                  color: randomColor,
                })
              }
            >
              {t("common.add")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const EditEmployeeModal = ({
  employee,
  config,
  onSave,
  onClose,
}: {
  employee: Employee;
  config: DashboardConfig;
  onSave: (emp: Employee) => void;
  onClose: () => void;
}) => {
  const { t } = useLanguage();
  const [perfIndex, setPerfIndex] = React.useState<
    number | null
  >(null);
  const [potIndex, setPotIndex] = React.useState<number | null>(
    null,
  );

  // Check if both fields are selected
  const isSaveDisabled =
    perfIndex === null || potIndex === null;

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogContent className="!max-w-[600px] p-0 overflow-hidden border border-[var(--theme-ref-border-moderate)] rounded-2xl bg-[var(--theme-ref-fill-default-enabled)] shadow-xl">
        <DialogHeader className="px-8 pt-8 pb-6 flex flex-row items-start justify-between border-none">
          <div>
            <DialogTitle className="text-lg font-['Open_Sans'] font-semibold text-[var(--theme-ref-text-default)]">
              {t("employee.edit")}
            </DialogTitle>
          </div>
        </DialogHeader>
        <DialogDescription className="sr-only">
          {t("employee.editDescription")}
        </DialogDescription>

        <div className="px-8 pb-8 space-y-6">
          <div className="p-4 bg-[var(--theme-ref-fill-default-muted)] rounded-xl border border-[var(--theme-ref-border-moderate)]">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-[var(--theme-ref-text-default)]">
                {employee.name}
              </h3>
              <p className="text-sm text-[var(--theme-ref-text-secondary)] font-medium">
                {employee.role}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                {config.xAxisLabel}
              </label>
              <Select
                value={perfIndex?.toString() ?? ""}
                onValueChange={(v) =>
                  setPerfIndex(v ? parseInt(v) : null)
                }
              >
                <SelectTrigger className="h-12 text-sm bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)] text-[var(--theme-ref-text-default)]">
                  <SelectValue
                    placeholder={t(
                      "dashboard.selectPerformance",
                    )}
                  />
                </SelectTrigger>
                <SelectContent className="bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)]">
                  {config.colLabels.map((l, i) => (
                    <SelectItem
                      key={i}
                      value={i.toString()}
                      className="text-[var(--theme-ref-text-default)]"
                    >
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)]">
                {config.yAxisLabel}
              </label>
              <Select
                value={potIndex?.toString() ?? ""}
                onValueChange={(v) =>
                  setPotIndex(v ? parseInt(v) : null)
                }
              >
                <SelectTrigger className="h-12 text-sm bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)] text-[var(--theme-ref-text-default)]">
                  <SelectValue
                    placeholder={t("dashboard.selectPotential")}
                  />
                </SelectTrigger>
                <SelectContent className="bg-[var(--theme-ref-fill-default-enabled)] border-[var(--theme-ref-border-moderate)]">
                  {config.rowLabels.map((l, i) => (
                    <SelectItem
                      key={i}
                      value={i.toString()}
                      className="text-[var(--theme-ref-text-default)]"
                    >
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="default"
              size="small"
              onClick={onClose}
            >
              {t("common.cancel")}
            </Button>
            <Button
              variant="primary"
              size="small"
              disabled={isSaveDisabled}
              onClick={() =>
                onSave({
                  ...employee,
                  performanceIndex: perfIndex!,
                  potentialIndex: potIndex!,
                })
              }
            >
              {t("common.save")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};