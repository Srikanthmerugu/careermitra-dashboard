import { useAuth } from '../../components/Auth/AuthContext';


export default function Profile() {
  const { token, logout } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">User Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700">Name</label>
            <p className="mt-1">John Doe</p>
          </div>
          <div>
            <label className="block text-gray-700">Email</label>
            <p className="mt-1">john.doe@example.com</p>
          </div>
          <div>
            <label className="block text-gray-700">Token</label>
            <p className="mt-1 text-xs break-all">{token}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}