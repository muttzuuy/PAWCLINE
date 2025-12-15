import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Edit, Trash2, Users } from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
    gelar: string | null;
    alamat: string | null;
    kontak: string | null;
}

export default function Index({
    users,
    role,
}: {
    users: User[];
    role: string;
}) {
    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus user ini?')) {
            router.delete(`/admin/user/${id}`);
        }
    };

    return (
        <AppSidebarLayout>
            <Head title={`Manajemen ${role === 'admin' ? 'Admin' : 'Dokter'}`} />
            <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold">
                        Manajemen {role === 'admin' ? 'Admin' : 'Dokter'}
                    </h1>
                    <Link href={`/admin/user/create?role=${role}`}>
                        <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah {role === 'admin' ? 'Admin' : 'Dokter'}
                        </Button>
                    </Link>
                </div>

                {users.length === 0 ? (
                    <Card className="p-12 text-center">
                        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Belum ada {role === 'admin' ? 'admin' : 'dokter'}</h3>
                        <Link href={`/admin/user/create?role=${role}`}>
                            <Button className="bg-pink-500 hover:bg-pink-600 text-white mt-4">
                                <Plus className="w-4 h-4 mr-2" />
                                Tambah {role === 'admin' ? 'Admin' : 'Dokter'}
                            </Button>
                        </Link>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {users.map((user) => (
                            <Card key={user.id} className="p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            {role === 'dokter' && user.gelar ? `dr. ${user.name} ${user.gelar}` : user.name}
                                        </h3>
                                        <p className="text-sm text-gray-600">{user.email}</p>
                                        {user.alamat && (
                                            <p className="text-sm text-gray-600">Alamat: {user.alamat}</p>
                                        )}
                                        {user.kontak && (
                                            <p className="text-sm text-gray-600">Kontak: {user.kontak}</p>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => router.visit(`/admin/user/${user.id}/edit`)}
                                        >
                                            <Edit className="w-4 h-4 mr-2" />
                                            Edit
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(user.id)}
                                        >
                                            <Trash2 className="w-4 h-4 mr-2" />
                                            Hapus
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppSidebarLayout>
    );
}

