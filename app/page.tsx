import Link from 'next/link';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

async function getUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
   
  });
  return res.json();
}

export default async function Home() {
  const users = await getUsers();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-900 mb-10">
          Foydalanuvchilar Ro‘yxati
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <Link
              key={user.id}
              href={`/users/${user.id}`}
              className="group block bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {user.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <h2 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                      {user.name}
                    </h2>
                    <p className="text-sm text-gray-500">@{user.username}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center">
                    <span className="mr-2">📧</span> {user.email}
                  </p>
                  <p className="flex items-center">
                    <span className="mr-2">📱</span> {user.phone}
                  </p>
                  <p className="flex items-center">
                    <span className="mr-2">🌐</span> {user.website}
                  </p>
                  <p className="flex items-center text-indigo-600 font-medium">
                    <span className="mr-2">🏢</span> {user.company.name}
                  </p>
                </div>

                <div className="mt-4 text-right">
                  <span className="inline-block text-xs font-medium text-indigo-600 group-hover:text-indigo-800">
                    Batafsil →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}