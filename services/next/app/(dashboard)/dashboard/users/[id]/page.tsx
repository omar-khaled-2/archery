import { EditUserForm } from "@/components/EditUserForm";
import { getUserById } from "../../actions";
import { UserDto } from "@/dto/user";

export default async function EditUserPage({
  params,
}: {
  params: { id: string };
}) {
  const result = await getUserById(Number(params.id));
  const user: UserDto = {
    id: result.id,
    firstName: result.firstName,
    lastName: result.lastName,
    email: result.email,
    isAdmin: result.isAdmin,
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Edit User</h1>
      <EditUserForm user={user} />
    </div>
  );
}
