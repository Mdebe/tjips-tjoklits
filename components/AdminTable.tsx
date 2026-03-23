export default function AdminTable() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <table className="w-full">
        <thead className="text-left text-sm text-gray-500">
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody className="text-sm">
          <tr className="border-t">
            <td className="py-3">John</td>
            <td>Wedding</td>
            <td className="text-yellow-500">Pending</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}