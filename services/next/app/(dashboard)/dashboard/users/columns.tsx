"use client";

import { BaseUserDto } from "@/dto/user";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";

export const columns: ColumnDef<BaseUserDto>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => {
      return (
        <Link
          href={"/dashboard/users/" + row.getValue("id")}
          className="underline"
        >
          {row.getValue("id")}
        </Link>
      );
    },
  },
  {
    accessorKey: "firstName",
    header: "First name",
  },
  {
    accessorKey: "lastName",
    header: "Last name",
  },

  {
    accessorKey: "email",
    header: "Email",
  },
];
