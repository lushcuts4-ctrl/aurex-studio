import {
  useCreateProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
} from "@/hooks/useProjects";
import { useAdminStore } from "@/store/adminStore";
import type { CreateProjectInput, Project, UpdateProjectInput } from "@/types";
import {
  Eye,
  Film,
  LayoutGrid,
  LogOut,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const CATEGORIES = [
  "Cinematic Reel",
  "Advertisement",
  "YouTube",
  "Wedding",
  "Brand Film",
] as const;

type Category = (typeof CATEGORIES)[number];

const EMPTY_FORM: CreateProjectInput = {
  title: "",
  category: "Cinematic Reel",
  description: "",
  videoUrl: "",
  thumbnailUrl: "",
  clientName: "",
  featured: false,
  order: BigInt(0),
};

const CATEGORY_COLORS: Record<string, string> = {
  "Cinematic Reel": "oklch(0.72 0.16 54 / 0.15)",
  Advertisement: "oklch(0.65 0.14 200 / 0.15)",
  YouTube: "oklch(0.60 0.22 25 / 0.15)",
  Wedding: "oklch(0.65 0.12 330 / 0.15)",
  "Brand Film": "oklch(0.62 0.18 270 / 0.15)",
};

const CATEGORY_TEXT: Record<string, string> = {
  "Cinematic Reel": "oklch(0.72 0.16 54)",
  Advertisement: "oklch(0.65 0.14 200)",
  YouTube: "oklch(0.72 0.22 25)",
  Wedding: "oklch(0.72 0.12 330)",
  "Brand Film": "oklch(0.72 0.18 270)",
};

interface ProjectFormProps {
  initial?: Project;
  onSave: (data: CreateProjectInput | UpdateProjectInput) => void;
  onCancel: () => void;
  isPending: boolean;
}

function ProjectForm({
  initial,
  onSave,
  onCancel,
  isPending,
}: ProjectFormProps) {
  const [form, setForm] = useState<CreateProjectInput>(
    initial
      ? {
          title: initial.title,
          category: initial.category,
          description: initial.description,
          videoUrl: initial.videoUrl,
          thumbnailUrl: initial.thumbnailUrl,
          clientName: initial.clientName,
          featured: initial.featured,
          order: initial.order,
        }
      : EMPTY_FORM,
  );
  const [focusedField, setFocusedField] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.videoUrl.trim()) {
      toast.error("Title and Video URL are required.");
      return;
    }
    if (initial) {
      onSave({ ...form, id: initial.id } as UpdateProjectInput);
    } else {
      onSave(form);
    }
  }

  const inputStyle = (fieldId: string) => ({
    background: "oklch(0.09 0 0)",
    border: `1px solid ${focusedField === fieldId ? "oklch(0.72 0.16 54 / 0.6)" : "oklch(0.20 0 0)"}`,
    boxShadow:
      focusedField === fieldId
        ? "0 0 0 3px oklch(0.72 0.16 54 / 0.08)"
        : "none",
    transition: "all 0.2s ease",
  });

  const fieldClass =
    "w-full px-3.5 py-2.5 rounded-lg text-foreground placeholder:text-muted-foreground/35 text-sm font-body focus:outline-none";

  return (
    <motion.form
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-4"
      data-ocid="project-form"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="form-title" className="text-label text-xs block">
            Title *
          </label>
          <input
            id="form-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            onFocus={() => setFocusedField("title")}
            onBlur={() => setFocusedField(null)}
            placeholder="e.g. Golden Hour Reel"
            className={fieldClass}
            style={inputStyle("title")}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="form-client" className="text-label text-xs block">
            Client Name
          </label>
          <input
            id="form-client"
            type="text"
            value={form.clientName}
            onChange={(e) =>
              setForm((f) => ({ ...f, clientName: e.target.value }))
            }
            onFocus={() => setFocusedField("clientName")}
            onBlur={() => setFocusedField(null)}
            placeholder="Brand / Creator Name"
            className={fieldClass}
            style={inputStyle("clientName")}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="form-category" className="text-label text-xs block">
          Category *
        </label>
        <select
          id="form-category"
          value={form.category}
          onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          onFocus={() => setFocusedField("category")}
          onBlur={() => setFocusedField(null)}
          className={fieldClass}
          style={inputStyle("category")}
          data-ocid="project-category-select"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c} style={{ background: "oklch(0.09 0 0)" }}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="form-description" className="text-label text-xs block">
          Description
        </label>
        <textarea
          id="form-description"
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
          onFocus={() => setFocusedField("desc")}
          onBlur={() => setFocusedField(null)}
          placeholder="Brief description of this project..."
          rows={2}
          className={`${fieldClass} resize-none`}
          style={inputStyle("desc")}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="form-videoUrl" className="text-label text-xs block">
            Video URL * (YouTube / Vimeo)
          </label>
          <input
            id="form-videoUrl"
            type="url"
            value={form.videoUrl}
            onChange={(e) =>
              setForm((f) => ({ ...f, videoUrl: e.target.value }))
            }
            onFocus={() => setFocusedField("videoUrl")}
            onBlur={() => setFocusedField(null)}
            placeholder="https://youtube.com/watch?v=..."
            className={fieldClass}
            style={inputStyle("videoUrl")}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="form-thumbUrl" className="text-label text-xs block">
            Thumbnail URL{" "}
            <span className="normal-case font-normal opacity-60">
              (optional)
            </span>
          </label>
          <input
            id="form-thumbUrl"
            type="url"
            value={form.thumbnailUrl}
            onChange={(e) =>
              setForm((f) => ({ ...f, thumbnailUrl: e.target.value }))
            }
            onFocus={() => setFocusedField("thumb")}
            onBlur={() => setFocusedField(null)}
            placeholder="https://..."
            className={fieldClass}
            style={inputStyle("thumb")}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={form.featured}
          aria-labelledby="featured-label"
          onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
          className="relative w-10 h-5.5 rounded-full transition-smooth focus-gold flex-shrink-0"
          style={{
            background: form.featured
              ? "oklch(0.72 0.16 54)"
              : "oklch(0.20 0 0)",
            width: "40px",
            height: "22px",
          }}
          data-ocid="project-featured-toggle"
        >
          <span
            className="absolute top-0.5 rounded-full transition-smooth"
            style={{
              width: "18px",
              height: "18px",
              background: form.featured ? "oklch(0.07 0 0)" : "oklch(0.40 0 0)",
              left: form.featured ? "calc(100% - 20px)" : "2px",
              transition: "left 0.2s ease, background 0.2s ease",
            }}
          />
        </button>
        <span
          id="featured-label"
          className="text-sm font-body cursor-pointer select-none"
          style={{ color: "oklch(0.75 0 0)" }}
        >
          Feature on homepage
        </span>
        {form.featured && (
          <span
            className="text-xs font-body font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: "oklch(0.72 0.16 54 / 0.15)",
              color: "oklch(0.72 0.16 54)",
              border: "1px solid oklch(0.72 0.16 54 / 0.3)",
            }}
          >
            ★ Featured
          </span>
        )}
      </div>

      <div
        className="flex items-center gap-3 pt-2"
        style={{ borderTop: "1px solid oklch(0.18 0 0)" }}
      >
        <motion.button
          type="submit"
          disabled={isPending}
          whileHover={{ scale: isPending ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2.5 rounded-lg font-body font-semibold text-sm focus-gold relative overflow-hidden"
          style={{
            background: "oklch(0.72 0.16 54)",
            color: "oklch(0.07 0 0)",
            boxShadow: "0 2px 16px oklch(0.72 0.16 54 / 0.3)",
            opacity: isPending ? 0.6 : 1,
            cursor: isPending ? "not-allowed" : "pointer",
          }}
          data-ocid="project-save-btn"
        >
          {isPending ? "Saving…" : initial ? "Save Changes" : "Add Project"}
        </motion.button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 rounded-lg font-body font-medium text-sm transition-smooth focus-gold"
          style={{
            border: "1px solid oklch(0.22 0 0)",
            color: "oklch(0.55 0 0)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "oklch(0.85 0 0)";
            e.currentTarget.style.borderColor = "oklch(0.32 0 0)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "oklch(0.55 0 0)";
            e.currentTarget.style.borderColor = "oklch(0.22 0 0)";
          }}
          data-ocid="project-cancel-btn"
        >
          Cancel
        </button>
      </div>
    </motion.form>
  );
}

export default function AdminDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<bigint | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const clearToken = useAdminStore((s) => s.clearToken);
  const { data: projects, isLoading } = useProjects();
  const { mutate: createProject, isPending: isCreating } = useCreateProject();
  const { mutate: updateProject, isPending: isUpdating } = useUpdateProject();
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    return projects.filter((p) => {
      const matchCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.clientName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  function handleCreate(data: CreateProjectInput | UpdateProjectInput) {
    createProject(data as CreateProjectInput, {
      onSuccess: () => {
        toast.success("Project added to portfolio.");
        setShowForm(false);
      },
      onError: () => toast.error("Failed to add project."),
    });
  }

  function handleUpdate(data: CreateProjectInput | UpdateProjectInput) {
    updateProject(data as UpdateProjectInput, {
      onSuccess: () => {
        toast.success("Project updated.");
        setEditingProject(null);
      },
      onError: () => toast.error("Failed to update project."),
    });
  }

  function handleDelete(id: bigint) {
    deleteProject(id, {
      onSuccess: () => {
        toast.success("Project removed.");
        setDeleteConfirm(null);
      },
      onError: () => toast.error("Failed to delete project."),
    });
  }

  const stats = [
    {
      label: "Total Projects",
      value: projects?.length ?? 0,
      icon: Film,
      color: "oklch(0.72 0.16 54)",
      bg: "oklch(0.72 0.16 54 / 0.1)",
    },
    {
      label: "Featured",
      value: projects?.filter((p) => p.featured).length ?? 0,
      icon: Star,
      color: "oklch(0.72 0.16 54)",
      bg: "oklch(0.72 0.16 54 / 0.1)",
    },
    {
      label: "Categories",
      value: new Set(projects?.map((p) => p.category)).size,
      icon: LayoutGrid,
      color: "oklch(0.65 0.14 200)",
      bg: "oklch(0.65 0.14 200 / 0.1)",
    },
  ];

  const isFormOpen = showForm || !!editingProject;

  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.07 0 0)", colorScheme: "dark" }}
    >
      {/* Ambient top glow */}
      <div
        className="fixed top-0 left-0 right-0 h-px pointer-events-none z-50"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.16 54 / 0.5) 40%, oklch(0.72 0.16 54 / 0.8) 50%, oklch(0.72 0.16 54 / 0.5) 60%, transparent)",
        }}
      />

      {/* Admin Header */}
      <header
        className="sticky top-0 z-40 px-6 py-3.5"
        style={{
          background: "oklch(0.09 0 0 / 0.95)",
          borderBottom: "1px solid oklch(0.72 0.16 54 / 0.15)",
          backdropFilter: "blur(20px)",
        }}
        data-ocid="admin-header"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{
                background: "oklch(0.72 0.16 54 / 0.12)",
                border: "1px solid oklch(0.72 0.16 54 / 0.3)",
              }}
            >
              <Film className="w-4.5 h-4.5 text-accent" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display italic text-xl text-foreground">
                Aurex <span className="text-accent">Studio</span>
              </span>
              <span
                className="text-xs font-body font-semibold tracking-widest uppercase px-2 py-0.5 rounded"
                style={{
                  background: "oklch(0.72 0.16 54 / 0.1)",
                  color: "oklch(0.72 0.16 54 / 0.8)",
                  border: "1px solid oklch(0.72 0.16 54 / 0.2)",
                }}
              >
                Admin
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Sparkles className="w-3.5 h-3.5 text-accent/30" />
            <button
              type="button"
              onClick={clearToken}
              className="flex items-center gap-2 text-sm font-body transition-smooth focus-gold rounded-lg px-3 py-2"
              style={{ color: "oklch(0.45 0 0)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "oklch(0.65 0.22 25)";
                e.currentTarget.style.background = "oklch(0.65 0.22 25 / 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "oklch(0.45 0 0)";
                e.currentTarget.style.background = "transparent";
              }}
              data-ocid="admin-logout-btn"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="relative rounded-xl p-5 flex items-center gap-4 overflow-hidden"
              style={{
                background: "oklch(0.10 0 0)",
                border: "1px solid oklch(0.16 0 0)",
              }}
              data-ocid={`admin-stat-${s.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: s.bg, border: `1px solid ${s.color}33` }}
              >
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
              <div>
                <div
                  className="font-display italic text-3xl leading-none"
                  style={{ color: "oklch(0.92 0 0)" }}
                >
                  {s.value}
                </div>
                <div className="text-label text-xs mt-1">{s.label}</div>
              </div>
              {/* Subtle corner gradient */}
              <div
                className="absolute top-0 right-0 w-16 h-16 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 100% 0%, ${s.color}18 0%, transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Projects Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.10 0 0)",
            border: "1px solid oklch(0.16 0 0)",
          }}
        >
          {/* Panel header */}
          <div
            className="px-6 py-4 flex items-center justify-between gap-4"
            style={{ borderBottom: "1px solid oklch(0.15 0 0)" }}
          >
            <h2 className="font-display italic text-xl text-foreground flex items-center gap-2">
              Projects
              {projects && projects.length > 0 && (
                <span
                  className="text-xs font-body font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: "oklch(0.72 0.16 54 / 0.1)",
                    color: "oklch(0.72 0.16 54)",
                    border: "1px solid oklch(0.72 0.16 54 / 0.25)",
                  }}
                >
                  {projects.length}
                </span>
              )}
            </h2>

            {!isFormOpen && (
              <div className="flex items-center gap-3 ml-auto">
                {/* Search */}
                <div
                  className="relative hidden sm:flex items-center"
                  data-ocid="admin-search"
                >
                  <Search
                    className="absolute left-3 w-3.5 h-3.5 pointer-events-none"
                    style={{ color: "oklch(0.40 0 0)" }}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects…"
                    className="pl-9 pr-3 py-2 rounded-lg text-sm font-body focus:outline-none w-44"
                    style={{
                      background: "oklch(0.13 0 0)",
                      border: "1px solid oklch(0.20 0 0)",
                      color: "oklch(0.85 0 0)",
                    }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2"
                      style={{ color: "oklch(0.45 0 0)" }}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <motion.button
                  type="button"
                  onClick={() => setShowForm(true)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-body font-semibold text-sm focus-gold"
                  style={{
                    background: "oklch(0.72 0.16 54)",
                    color: "oklch(0.07 0 0)",
                    boxShadow: "0 2px 16px oklch(0.72 0.16 54 / 0.3)",
                  }}
                  data-ocid="admin-add-project-btn"
                >
                  <Plus className="w-4 h-4" />
                  Add Project
                </motion.button>
              </div>
            )}
          </div>

          {/* Category filter pills */}
          {!isFormOpen && projects && projects.length > 0 && (
            <div
              className="px-6 py-3 flex items-center gap-2 flex-wrap"
              style={{ borderBottom: "1px solid oklch(0.14 0 0)" }}
            >
              {(["All", ...CATEGORIES] as const).map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat as Category | "All")}
                    className="text-xs font-body font-semibold px-3 py-1 rounded-full transition-smooth focus-gold"
                    style={{
                      background: isActive
                        ? cat === "All"
                          ? "oklch(0.72 0.16 54)"
                          : (CATEGORY_COLORS[cat] ??
                            "oklch(0.72 0.16 54 / 0.15)")
                        : "oklch(0.14 0 0)",
                      color: isActive
                        ? cat === "All"
                          ? "oklch(0.07 0 0)"
                          : (CATEGORY_TEXT[cat] ?? "oklch(0.72 0.16 54)")
                        : "oklch(0.45 0 0)",
                      border: `1px solid ${isActive ? "transparent" : "oklch(0.20 0 0)"}`,
                    }}
                    data-ocid="admin-category-filter"
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          {/* Add/Edit Form */}
          <AnimatePresence>
            {isFormOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div
                  className="px-6 py-6"
                  style={{
                    borderBottom: "1px solid oklch(0.14 0 0)",
                    background: "oklch(0.09 0 0)",
                  }}
                  data-ocid={showForm ? "admin-add-form" : "admin-edit-form"}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-1 h-6 rounded-full"
                      style={{ background: "oklch(0.72 0.16 54)" }}
                    />
                    <h3 className="font-display italic text-lg text-foreground">
                      {showForm
                        ? "New Project"
                        : `Edit: ${editingProject?.title}`}
                    </h3>
                  </div>
                  <ProjectForm
                    initial={editingProject ?? undefined}
                    onSave={showForm ? handleCreate : handleUpdate}
                    onCancel={() => {
                      setShowForm(false);
                      setEditingProject(null);
                    }}
                    isPending={showForm ? isCreating : isUpdating}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Project list */}
          {isLoading ? (
            <div className="px-6 py-6 space-y-3">
              {[1, 2, 3, 4].map((k) => (
                <div
                  key={k}
                  className="h-16 rounded-lg animate-pulse"
                  style={{ background: "oklch(0.13 0 0)" }}
                />
              ))}
            </div>
          ) : !filteredProjects.length ? (
            <div
              className="px-6 py-16 text-center"
              data-ocid="admin-empty-state"
            >
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                style={{
                  background: "oklch(0.72 0.16 54 / 0.08)",
                  border: "1px solid oklch(0.72 0.16 54 / 0.2)",
                }}
              >
                <Film className="w-7 h-7 text-accent/50" />
              </div>
              <p className="font-display italic text-xl text-foreground mb-2">
                {searchQuery || activeCategory !== "All"
                  ? "No matching projects"
                  : "No projects yet"}
              </p>
              <p className="text-sm" style={{ color: "oklch(0.45 0 0)" }}>
                {searchQuery || activeCategory !== "All"
                  ? "Try adjusting your filters"
                  : 'Click "Add Project" to add your first project.'}
              </p>
            </div>
          ) : (
            <div
              className="divide-y"
              style={{ borderColor: "oklch(0.13 0 0)" }}
              data-ocid="admin-project-list"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id.toString()}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="px-6 py-4 flex items-center gap-4 group"
                  style={{ borderColor: "oklch(0.13 0 0)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "oklch(0.12 0 0)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                  data-ocid="admin-project-row"
                >
                  {/* Thumbnail */}
                  <div
                    className="w-16 h-11 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: "oklch(0.14 0 0)",
                      border: "1px solid oklch(0.18 0 0)",
                    }}
                  >
                    {project.thumbnailUrl ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Film
                        className="w-4 h-4"
                        style={{ color: "oklch(0.30 0 0)" }}
                      />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap min-w-0">
                      <span className="font-body font-medium text-foreground truncate text-sm">
                        {project.title}
                      </span>
                      {project.featured && (
                        <span
                          className="text-xs font-body font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{
                            background: "oklch(0.72 0.16 54 / 0.12)",
                            color: "oklch(0.72 0.16 54)",
                            border: "1px solid oklch(0.72 0.16 54 / 0.25)",
                          }}
                        >
                          ★ Featured
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="text-xs font-body font-semibold px-2 py-0.5 rounded"
                        style={{
                          background:
                            CATEGORY_COLORS[project.category] ??
                            "oklch(0.16 0 0)",
                          color:
                            CATEGORY_TEXT[project.category] ??
                            "oklch(0.65 0 0)",
                        }}
                      >
                        {project.category}
                      </span>
                      {project.clientName && (
                        <span
                          className="text-xs"
                          style={{ color: "oklch(0.42 0 0)" }}
                        >
                          {project.clientName}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Video URL (truncated) */}
                  <div className="hidden md:block flex-shrink-0 w-40">
                    <span
                      className="text-xs truncate block"
                      style={{ color: "oklch(0.35 0 0)" }}
                      title={project.videoUrl}
                    >
                      {project.videoUrl.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {project.videoUrl && (
                      <a
                        href={project.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg transition-smooth focus-gold"
                        style={{ color: "oklch(0.38 0 0)" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "oklch(0.72 0.16 54)";
                          e.currentTarget.style.background =
                            "oklch(0.72 0.16 54 / 0.08)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = "oklch(0.38 0 0)";
                          e.currentTarget.style.background = "transparent";
                        }}
                        aria-label="Preview video"
                        data-ocid="admin-preview-btn"
                      >
                        <Eye className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(project);
                        setShowForm(false);
                      }}
                      className="p-2 rounded-lg transition-smooth focus-gold"
                      style={{ color: "oklch(0.38 0 0)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "oklch(0.85 0 0)";
                        e.currentTarget.style.background = "oklch(0.20 0 0)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "oklch(0.38 0 0)";
                        e.currentTarget.style.background = "transparent";
                      }}
                      aria-label="Edit project"
                      data-ocid="admin-edit-btn"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <AnimatePresence mode="wait">
                      {deleteConfirm === project.id ? (
                        <motion.div
                          key="confirm"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="flex items-center gap-1.5 ml-1"
                        >
                          <button
                            type="button"
                            onClick={() => handleDelete(project.id)}
                            disabled={isDeleting}
                            className="px-3 py-1.5 text-xs rounded-lg font-body font-semibold focus-gold transition-smooth"
                            style={{
                              background: "oklch(0.65 0.22 25 / 0.15)",
                              color: "oklch(0.72 0.22 25)",
                              border: "1px solid oklch(0.65 0.22 25 / 0.35)",
                            }}
                            data-ocid="admin-confirm-delete-btn"
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(null)}
                            className="p-1.5 rounded-lg focus-gold transition-smooth"
                            style={{ color: "oklch(0.45 0 0)" }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = "oklch(0.75 0 0)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = "oklch(0.45 0 0)";
                            }}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      ) : (
                        <motion.button
                          key="delete"
                          type="button"
                          onClick={() => setDeleteConfirm(project.id)}
                          className="p-2 rounded-lg transition-smooth focus-gold"
                          style={{ color: "oklch(0.38 0 0)" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = "oklch(0.72 0.22 25)";
                            e.currentTarget.style.background =
                              "oklch(0.65 0.22 25 / 0.08)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = "oklch(0.38 0 0)";
                            e.currentTarget.style.background = "transparent";
                          }}
                          aria-label="Delete project"
                          data-ocid="admin-delete-btn"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
