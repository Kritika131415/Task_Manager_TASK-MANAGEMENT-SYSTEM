export default function TaskTable({ tasks }) {
  return (
    <table className="w-full border-collapse border">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">Title</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Assignee</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t.id}>
            <td className="border p-2">{t.title}</td>
            <td className="border p-2">{t.status}</td>
            <td className="border p-2">{t.assignee?.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
