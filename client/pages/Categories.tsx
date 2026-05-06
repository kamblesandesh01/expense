import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Tag,
  ShoppingBag,
  Utensils,
  Zap,
  Droplet,
  Heart,
  Smartphone,
  MapPin,
  Gift,
  Gamepad2,
  Pill,
  Home,
  Plane,
  Search,
} from "lucide-react";
import { toast } from "sonner";

const CATEGORY_ICONS = [
  { name: "Shopping", icon: ShoppingBag },
  { name: "Food", icon: Utensils },
  { name: "Electricity", icon: Zap },
  { name: "Water", icon: Droplet },
  { name: "Health", icon: Heart },
  { name: "Phone", icon: Smartphone },
  { name: "Travel", icon: MapPin },
  { name: "Entertainment", icon: Gamepad2 },
  { name: "Gifts", icon: Gift },
  { name: "Medicine", icon: Pill },
  { name: "Housing", icon: Home },
  { name: "Vacation", icon: Plane },
];

const COLORS = [
  { name: "Red", bg: "bg-red-500", light: "bg-red-500/20", text: "text-red-600" },
  { name: "Orange", bg: "bg-orange-500", light: "bg-orange-500/20", text: "text-orange-600" },
  { name: "Yellow", bg: "bg-yellow-500", light: "bg-yellow-500/20", text: "text-yellow-600" },
  { name: "Green", bg: "bg-green-500", light: "bg-green-500/20", text: "text-green-600" },
  { name: "Blue", bg: "bg-blue-500", light: "bg-blue-500/20", text: "text-blue-600" },
  { name: "Purple", bg: "bg-purple-500", light: "bg-purple-500/20", text: "text-purple-600" },
  { name: "Pink", bg: "bg-pink-500", light: "bg-pink-500/20", text: "text-pink-600" },
  { name: "Cyan", bg: "bg-cyan-500", light: "bg-cyan-500/20", text: "text-cyan-600" },
];

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  expenseCount: number;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([
    { id: "1", name: "Shopping", icon: "ShoppingBag", color: "Red", expenseCount: 24 },
    { id: "2", name: "Food & Dining", icon: "Utensils", color: "Orange", expenseCount: 32 },
    { id: "3", name: "Utilities", icon: "Zap", color: "Yellow", expenseCount: 12 },
    { id: "4", name: "Health & Medical", icon: "Heart", color: "Pink", expenseCount: 8 },
    { id: "5", name: "Entertainment", icon: "Gamepad2", color: "Purple", expenseCount: 15 },
    { id: "6", name: "Travel", icon: "Plane", color: "Blue", expenseCount: 6 },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", icon: "Shopping", color: "Blue" });

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter a category name");
      return;
    }

    if (editingId) {
      setCategories(
        categories.map((cat) =>
          cat.id === editingId ? { ...cat, ...formData } : cat
        )
      );
    } else {
      setCategories([
        ...categories,
        {
          id: Date.now().toString(),
          ...formData,
          expenseCount: 0,
        },
      ]);
    }

    setFormData({ name: "", icon: "Shopping", color: "Blue" });
    setEditingId(null);
    setShowModal(false);
    toast.success(editingId ? "Category updated" : "Category created");
  };

  const handleEdit = (category: Category) => {
    setFormData({
      name: category.name,
      icon: category.icon,
      color: category.color,
    });
    setEditingId(category.id);
    setShowModal(true);
  };

  const handleDelete = (category: Category) => {
    setCategoryToDelete(category);
  };

  const handleConfirmDelete = () => {
    if (!categoryToDelete) return;
    setCategories(categories.filter((cat) => cat.id !== categoryToDelete.id));
    setCategoryToDelete(null);
    toast.success("Category deleted");
  };

  const handleOpenModal = () => {
    setFormData({ name: "", icon: "Shopping", color: "Blue" });
    setEditingId(null);
    setShowModal(true);
  };

  const getColorConfig = (colorName: string) => {
    return COLORS.find((c) => c.name === colorName) || COLORS[0];
  };

  const getIcon = (iconName: string) => {
    const iconObj = CATEGORY_ICONS.find((i) => i.name === iconName);
    return iconObj?.icon || Tag;
  };

  const colorConfig = getColorConfig(formData.color);
  const SelectedIcon = getIcon(formData.icon);

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Expense Categories
            </h2>
            <p className="text-sm text-muted-foreground md:text-base mt-1">
              Manage and organize your expense categories
            </p>
          </div>
          <button
            onClick={handleOpenModal}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:shadow-lg transition-all self-start sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((category) => {
            const color = getColorConfig(category.color);
            const Icon = getIcon(category.icon);

            return (
              <div
                key={category.id}
                className="rounded-lg border border-border bg-card p-4 hover:shadow-lg transition-all"
              >
                {/* Category Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`rounded-lg ${color.light} p-3`}>
                    <Icon className={`h-6 w-6 ${color.text}`} />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(category)}
                      className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(category)}
                      className="p-2 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Category Name */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {category.name}
                </h3>

                {/* Category Stats */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Expenses</span>
                  <span className="text-lg font-bold text-primary">
                    {category.expenseCount}
                  </span>
                </div>

                {/* Color Badge */}
                <div className="mt-3 flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${color.bg}`} />
                  <span className="text-xs text-muted-foreground">{category.color}</span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="rounded-lg border border-border bg-card p-8 text-center">
            <Tag className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground">No categories found</p>
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Categories</p>
            <p className="text-3xl font-bold text-primary">{categories.length}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
            <p className="text-3xl font-bold text-primary">
              {categories.reduce((sum, cat) => sum + cat.expenseCount, 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Add/Edit Category Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                {editingId ? "Edit Category" : "Add New Category"}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {editingId
                  ? "Update category details"
                  : "Create a new expense category"}
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              {/* Category Name */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Shopping, Food & Dining"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              {/* Icon Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Icon
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {CATEGORY_ICONS.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <button
                        key={item.name}
                        onClick={() =>
                          setFormData({ ...formData, icon: item.name })
                        }
                        className={`p-3 rounded-lg border-2 transition-colors ${
                          formData.icon === item.name
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        }`}
                        title={item.name}
                      >
                        <ItemIcon className="h-5 w-5 text-foreground" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Color
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color.name}
                      onClick={() =>
                        setFormData({ ...formData, color: color.name })
                      }
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        formData.color === color.name
                          ? `${color.bg} border-white/50`
                          : `${color.light} border-transparent hover:border-white/30`
                      }`}
                      title={color.name}
                    >
                      <div className={`h-5 w-5 rounded-full ${color.bg}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="p-4 rounded-lg bg-muted/50 flex items-center gap-3">
                <div className={`rounded-lg ${colorConfig.light} p-3`}>
                  <SelectedIcon className={`h-6 w-6 ${colorConfig.text}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {formData.name || "Category Name"}
                  </p>
                  <p className="text-xs text-muted-foreground">Preview</p>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2 px-4 rounded-lg bg-primary hover:shadow-lg transition-all text-primary-foreground font-medium"
              >
                {editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}

      {categoryToDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">Delete Category</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Are you sure you want to delete <span className="font-medium text-foreground">{categoryToDelete.name}</span>?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setCategoryToDelete(null)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-2 px-4 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-all font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
