export default function Layout({
  inventory,
  product,
}: {
  inventory: React.ReactNode;
  product: React.ReactNode;
}) {
  return (
    <div className="flex flex-row">
      <div className="flex-1">{product}</div>

      <div className="flex-1">{inventory}</div>
    </div>
  );
}
