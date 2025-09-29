"use client";

import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { TrashIcon } from "lucide-react";
import { deleteBrand } from "../actions";
import { BrandDto } from "@/dto/brand";

export const columns: ColumnDef<BrandDto>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    cell: ({ row }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => deleteBrand(row.getValue("id"))}
          size="icon"
        >
          <TrashIcon />
        </Button>
      );
    },
    header: "Action",
    maxSize: 1,
  },
];
