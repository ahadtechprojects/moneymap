export default function Settings() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>
      <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-800">
        <h3 className="font-semibold mb-4">Profile</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm">Name</label>
            <input
              type="text"
              defaultValue="John Doe"
              className="mt-1 w-full p-2 rounded-lg border dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input
              type="email"
              defaultValue="john@example.com"
              className="mt-1 w-full p-2 rounded-lg border dark:bg-gray-700"
            />
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
