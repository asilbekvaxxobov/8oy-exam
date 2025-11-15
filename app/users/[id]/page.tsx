import Link from 'next/link';
import { notFound } from 'next/navigation';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {

  });

  if (!res.ok) throw new Error('Foydalanuvchi topilmadi');
  return res.json();
}

export default async function UserPage({ params }: { params: { id: string } }) {
  let user: User;
  try {
    user = await getUser(params.id);
  } catch (error) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 text-sm font-medium"
        >
          ← Orqaga
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {user.name.charAt(0)}
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
              <p className="text-lg text-indigo-600 mb-6">@{user.username}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Kontakt
                  </h3>
                  <div className="space-y-2">
                    <p className="flex items-center text-gray-700">
                      <span className="mr-2">📧</span> {user.email}
                    </p>
                    <p className="flex items-center text-gray-700">
                      <span className="mr-2">📱</span> {user.phone}
                    </p>
                    <p className="flex items-center text-gray-700">
                      <span className="mr-2">🌐</span>{' '}
                      <a
                        href={`http://${user.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline"
                      >
                        {user.website}
                      </a>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Manzil
                  </h3>
                  <p className="text-gray-700">
                    {user.address.street}, {user.address.suite}
                    <br />
                    {user.address.city}, {user.address.zipcode}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Kompaniya
                </h3>
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-5">
                  <h4 className="font-semibold text-lg text-indigo-900">{user.company.name}</h4>
                  <p className="text-gray-600 italic mt-1">"{user.company.catchPhrase}"</p>
                  <p className="text-sm text-gray-500 mt-2">{user.company.bs}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}