import { useAuth } from '../../context/AuthContext';

const AdminSettings = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Settings</h1>

      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">Admin Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block font-semibold mb-2">Name</label>
            <p className="text-gray-600">{user?.name}</p>
          </div>
          <div>
            <label className="block font-semibold mb-2">Email</label>
            <p className="text-gray-600">{user?.email}</p>
          </div>
          <div>
            <label className="block font-semibold mb-2">Role</label>
            <p className="text-gray-600">{user?.role}</p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">System Information</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">
              FoodieX Restaurant Ordering System v1.0
            </p>
            <p className="text-sm text-gray-600 mt-2">
              For support, contact: admin@foodiex.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;

