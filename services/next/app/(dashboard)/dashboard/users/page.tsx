import React from "react";
import { DataTable } from "@/components/ui/data-table";
import { getUsers } from "../actions";
import { columns } from "./columns";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BaseUserDto } from "@/dto/user";

const PAGE_SIZE = 10;

export default async function UsersPage(props: PageProps<never>) {
  const searchParams = await props.searchParams;

  const pageIndex = Number(searchParams["page"] as string) - 1 || 0;

  const [result, count] = await getUsers({
    pagination: {
      pageIndex,
      pageSize: PAGE_SIZE,
    },
  });
  const users: BaseUserDto[] = result.map((user) => ({
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
  }));
  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-2xl font-bold">Users</h1>
        <Button asChild variant="outline">
          <Link href="/dashboard/users/add">Create new</Link>
        </Button>
      </div>

      <DataTable
        data={users}
        count={count}
        pageSize={PAGE_SIZE}
        columns={columns}
      />
    </div>
  );
}
