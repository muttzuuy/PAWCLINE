import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Head, Link } from '@inertiajs/react';
import { Card } from '@/components/ui/card';
import { Users, Stethoscope, FileCheck, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Dashboard({
    totalPemilikHewan,
    totalDokter,
    verifikasiPending,
    antrianHariIni,
}: {
    totalPemilikHewan: number;
    totalDokter: number;
    verifikasiPending: number;
    antrianHariIni: number;
}) {
    return (
        <AppSidebarLayout>
            <Head title="Dashboard Admin" />
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-6">Dashboard Admin</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <Card className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <Users className="w-6 h-6 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total Pemilik Hewan</p>
                                <p className="text-2xl font-bold">{totalPemilikHewan}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-green-100 rounded-lg">
                                <Stethoscope className="w-6 h-6 text-green-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total Dokter</p>
                                <p className="text-2xl font-bold">{totalDokter}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-orange-100 rounded-lg">
                                <FileCheck className="w-6 h-6 text-orange-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Verifikasi Pending</p>
                                <p className="text-2xl font-bold">{verifikasiPending}</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-pink-100 rounded-lg">
                                <Calendar className="w-6 h-6 text-pink-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Antrian Hari Ini</p>
                                <p className="text-2xl font-bold">{antrianHariIni}</p>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="p-6">
                        <h3 className="font-bold mb-4">Manajemen User</h3>
                        <div className="space-y-2">
                            <Link href="/admin/user?role=admin">
                                <Button variant="outline" className="w-full justify-start">
                                    Kelola Admin
                                </Button>
                            </Link>
                            <Link href="/admin/user?role=dokter">
                                <Button variant="outline" className="w-full justify-start">
                                    Kelola Dokter
                                </Button>
                            </Link>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="font-bold mb-4">Verifikasi</h3>
                        <Link href="/admin/verifikasi">
                            <Button variant="outline" className="w-full justify-start">
                                Verifikasi Akun Pemilik Hewan
                                {verifikasiPending > 0 && (
                                    <span className="ml-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                                        {verifikasiPending}
                                    </span>
                                )}
                            </Button>
                        </Link>
                    </Card>

                    <Card className="p-6">
                        <h3 className="font-bold mb-4">Antrian</h3>
                        <div className="space-y-2">
                            <Link href="/admin/antrian">
                                <Button variant="outline" className="w-full justify-start">
                                    Daftar Antrian Hari Ini
                                </Button>
                            </Link>
                            <Link href="/admin/antrian/riwayat">
                                <Button variant="outline" className="w-full justify-start">
                                    Riwayat Antrian
                                </Button>
                            </Link>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="font-bold mb-4">Jadwal Dokter</h3>
                        <Link href="/admin/jadwal-dokter">
                            <Button variant="outline" className="w-full justify-start">
                                Kelola Jadwal Dokter
                            </Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </AppSidebarLayout>
    );
}

