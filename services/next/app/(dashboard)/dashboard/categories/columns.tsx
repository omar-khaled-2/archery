"use client";

import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { TrashIcon } from "lucide-react";
import { deleteCategory, editCategory } from "../actions";
import { CategoryDto } from "@/dto/category";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface EditableNameCellProps {
  category: CategoryDto;
}

const EditableNameCell: React.FC<EditableNameCellProps> = ({
  category: { id, name },
}) => {
  const [isEditting, setIsEditing] = useState(false);
  const [value, setValue] = useState(name);
  if (isEditting)
    return (
      <Input
        className="w-sm"
        value={value}
        autoFocus
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={async (e) => {
          if (e.key === "Enter") {
            await editCategory(id, value);
            setIsEditing(false);
          }
        }}
      />
    );
  return <p onClick={() => setIsEditing(true)}>{value}</p>;
};

export const columns: ColumnDef<CategoryDto>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => {
      return <p>{row.getValue("id")}</p>;
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <EditableNameCell category={row.original} />,
  },
  {
    cell: ({ row }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => deleteCategory(row.getValue("id"))}
          size="icon"
        >
          <TrashIcon />
        </Button>
      );
    },
    header: "Action",
  },
];
