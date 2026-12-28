"use client";

import { toast } from "@heroui/react";
import { ImageUpload } from "@/components/ImageUpload";
import { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";
import { ActionButton, Panel } from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import type { Category } from "@/types/admin";
import { LOAD_ERROR } from "@/lib/messages";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/lib/actions/categories";
import { useRouter } from "next/navigation";

const inputClass =
  "w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] focus:border-[#0D7A6F] focus:outline-none";

const CategoryForm = ({
  category,
  onSaved,
  onCancel,
}: {
  category: Category | null;
  onSaved: () => void;
  onCancel: () => void;
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) || "").trim();
    const payload = {
      name: text("name"),
      description: text("description"),
      image: text("image"),
      isActive: form.get("isActive") === "on",
    };

    if (payload.name.length < 2 || payload.name.length > 50) {
      setError("Name must be 2 to 50 characters.");
      return;
    }
    if (!payload.description || payload.description.length > 300) {
      setError("Description is required, up to 300 characters.");
      return;
    }
    if (payload.image && !/^https?:\/\/\S+$/i.test(payload.image)) {
      setError("Enter a valid image URL.");
      return;
    }

    setIsSaving(true);
    const res = category
      ? await updateCategory(category._id, payload)
      : await createCategory(payload);
    setIsSaving(false);
    if (!res.ok) {
      const message = res.message || "Please try again.";
      setError(message);
      toast.danger("Could not save the category", { description: message });
      return;
    }
    toast.success(category ? "Category updated" : "Category created");
    onSaved();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-4 grid gap-3 rounded-xl border border-[#E2E8F0] p-4 sm:grid-cols-2"
    >
      <input
        name="name"
        aria-label="Category name"
        placeholder="Category name"
        defaultValue={category?.name}
        className={inputClass}
      />
      <textarea
        name="description"
        aria-label="Description"
        placeholder="Short description"
        defaultValue={category?.description}
        rows={2}
        className={`sm:col-span-2 ${inputClass}`}
      />
      <div className="sm:col-span-2">
        <p className="mb-2 text-[13px] text-[#64748B]">
          Category image (optional)
        </p>
        <ImageUpload
          id="image"
          name="image"
          initial={category?.image ? [category.image] : []}
          onUploadingChange={setIsUploading}
        />
      </div>
      <label className="flex items-center gap-2 text-[13.5px]">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={category?.isActive ?? true}
        />
        Active
      </label>
      <div className="flex items-center justify-end gap-3">
        <ActionButton onClick={onCancel}>Cancel</ActionButton>
        <button
          type="submit"
          disabled={isSaving || isUploading}
          className="h-9 cursor-pointer rounded-[10px] bg-[#0D7A6F] px-4 text-[13px] font-semibold text-white hover:bg-[#095C54] disabled:opacity-70"
        >
          {isSaving ? "Saving..." : "Save Category"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-[13px] text-[#B91C1C] sm:col-span-2">
          {error}
        </p>
      )}
    </form>
  );
};

const CategoriesTable = ({ categories }: { categories: Category[] | null }) => {
  const router = useRouter();
  const action = useAdminAction();
  // undefined = form closed, null = new category
  const [editing, setEditing] = useState<Category | null | undefined>();

  const columns: Column<Category>[] = [
    { header: "Category Name", cell: (category) => category.name },
    { header: "Description", cell: (category) => category.description },
    { header: "Listings", cell: (category) => category.listingCount ?? "—" },
    {
      header: "Active",
      cell: (category) => (category.isActive ? "Active" : "Hidden"),
    },
    {
      header: "Actions",
      align: "right",
      cell: (category) => (
        <div className="flex justify-end gap-3">
          <ActionButton onClick={() => setEditing(category)}>Edit</ActionButton>
          {category.listingCount ? (
            <span className="text-[13px] text-[#94A3B8]">Delete Disabled</span>
          ) : (
            <ActionButton
              danger
              onClick={() =>
                action.ask({
                  title: "Delete category?",
                  description: `"${category.name}" will be deleted.`,
                  confirmLabel: "Delete",
                  destructive: true,
                  success: "Category deleted",
                  send: () => deleteCategory(category._id),
                })
              }
            >
              Delete
            </ActionButton>
          )}
        </div>
      ),
    },
  ];

  return (
    <Panel
      title="Categories"
      toolbar={
        <ActionButton onClick={() => setEditing(null)}>
          + Add Category
        </ActionButton>
      }
    >
      {editing !== undefined && (
        <CategoryForm
          key={editing?._id ?? "new"}
          category={editing}
          onCancel={() => setEditing(undefined)}
          onSaved={() => {
            setEditing(undefined);
            router.refresh();
          }}
        />
      )}
      <DataTable
        columns={columns}
        rows={categories ?? []}
        error={categories ? null : LOAD_ERROR}
        emptyMessage="No categories yet."
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
};

export default CategoriesTable;
