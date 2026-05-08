import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { LogOut, Plus, Loader2, ChevronLeft, ChevronRight, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "wouter";

const ITEMS_PER_PAGE = 10;

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newAdminName, setNewAdminName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  // Query para verificar autenticación
  const authCheckQuery = trpc.auth.adminCheckAuth.useQuery(undefined, {
    retry: 1,
  });
  
  const quotationsQuery = trpc.quotations.list.useQuery(undefined, {
    enabled: authCheckQuery.data?.isAdmin === true,
  });
  
  const createAdminMutation = trpc.admin.createUser.useMutation({
    onSuccess: () => {
      setNewAdminEmail("");
      setNewAdminPassword("");
      setNewAdminName("");
      setOpenModal(false);
      toast.success("Administrador creado exitosamente");
    },
    onError: (err) => {
      toast.error(`Error: ${err.message}`);
    },
  });
  
  const updateStatusMutation = trpc.quotations.updateStatus.useMutation({
    onSuccess: () => {
      setUpdatingId(null);
      quotationsQuery.refetch();
      toast.success("Estado actualizado exitosamente");
    },
    onError: (err) => {
      setUpdatingId(null);
      toast.error(`Error: ${err.message}`);
    },
  });
  
  const logoutMutation = trpc.auth.adminLogout.useMutation({
    onSuccess: () => {
      toast.success("Sesión cerrada");
      setTimeout(() => {
        setLocation("/admin-login");
      }, 500);
    },
  });

  // Redirigir si no está autenticado
  useEffect(() => {
    if (authCheckQuery.isLoading) {
      return; // Esperando verificación
    }
    
    if (!authCheckQuery.data?.isAdmin) {
      setLocation("/admin-login");
    }
  }, [authCheckQuery.data?.isAdmin, authCheckQuery.isLoading, setLocation]);

  // Mostrar pantalla de carga mientras se verifica
  if (authCheckQuery.isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-orange-500" />
          </div>
          <p className="text-lg font-medium">Verificando acceso...</p>
          <p className="text-slate-400 text-sm">Por favor espera un momento</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado, no renderizar nada (se redirige en useEffect)
  if (!authCheckQuery.data?.isAdmin) {
    return null;
  }

  const quotations = quotationsQuery.data || [];

  // Datos para gráficas
  const statusCounts = {
    new: quotations.filter((q) => q.status === "new").length,
    contacted: quotations.filter((q) => q.status === "contacted").length,
    "in-progress": quotations.filter((q) => q.status === "in-progress").length,
    completed: quotations.filter((q) => q.status === "completed").length,
    rejected: quotations.filter((q) => q.status === "rejected").length,
  };

  const serviceTypeCounts = {
    software: quotations.filter((q) => q.serviceType === "software").length,
    landing: quotations.filter((q) => q.serviceType === "landing").length,
    web3: quotations.filter((q) => q.serviceType === "web3").length,
  };

  const barChartData = [
    { name: "Nuevo", value: statusCounts.new },
    { name: "Contactado", value: statusCounts.contacted },
    { name: "En Progreso", value: statusCounts["in-progress"] },
    { name: "Completado", value: statusCounts.completed },
    { name: "Rechazado", value: statusCounts.rejected },
  ];

  const pieChartData = [
    { name: "Software", value: serviceTypeCounts.software },
    { name: "Landing", value: serviceTypeCounts.landing },
    { name: "Web3", value: serviceTypeCounts.web3 },
  ];

  const COLORS = ["#f97316", "#06b6d4", "#8b5cf6"];

  // Paginación
  const totalPages = Math.ceil(quotations.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedQuotations = quotations.slice(startIndex, endIndex);

  const handleCreateAdmin = async () => {
    if (!newAdminEmail || !newAdminPassword) {
      toast.error("Email y contraseña son requeridos");
      return;
    }
    await createAdminMutation.mutateAsync({
      email: newAdminEmail,
      password: newAdminPassword,
      name: newAdminName || undefined,
    });
  };

  const handleStatusChange = (quotationId: number, newStatus: string) => {
    setUpdatingId(quotationId);
    updateStatusMutation.mutate({
      id: quotationId,
      status: newStatus as any,
    });
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Panel de Administración</h1>
            <p className="text-slate-400 mt-1">Gestiona cotizaciones y usuarios</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={openModal} onOpenChange={setOpenModal}>
              <DialogTrigger asChild>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo Admin
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-800 border-slate-700">
                <DialogHeader>
                  <DialogTitle>Crear Nuevo Usuario Administrativo</DialogTitle>
                  <DialogDescription>Agrega un nuevo administrador al sistema</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-300">Email</label>
                    <Input
                      type="email"
                      placeholder="admin@example.com"
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      className="mt-1 bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-300">Contraseña</label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      className="mt-1 bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-300">Nombre (opcional)</label>
                    <Input
                      type="text"
                      placeholder="Nombre del admin"
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      className="mt-1 bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <Button
                    onClick={handleCreateAdmin}
                    disabled={createAdminMutation.isPending || !newAdminEmail || !newAdminPassword}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                  >
                    {createAdminMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creando...
                      </>
                    ) : (
                      "Crear Admin"
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar Sesión
            </Button>
          </div>
        </div>

        {/* Gráficas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Estado de Cotizaciones</CardTitle>
              <CardDescription>Distribución por estado</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                  <Bar dataKey="value" fill="#f97316" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle>Servicios Solicitados</CardTitle>
              <CardDescription>Distribución por tipo de servicio</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabla de cotizaciones */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle>Cotizaciones Recibidas</CardTitle>
            <CardDescription>Total: {quotations.length} | Página {currentPage} de {totalPages || 1}</CardDescription>
          </CardHeader>
          <CardContent>
            {quotationsQuery.isLoading ? (
              <div className="text-center py-12">
                <div className="flex justify-center mb-4">
                  <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
                </div>
                <p className="text-slate-400">Cargando cotizaciones...</p>
              </div>
            ) : quotations.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">No hay cotizaciones aún</p>
                <p className="text-slate-500 text-sm mt-2">Las cotizaciones aparecerán aquí cuando se reciban</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto mb-4">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-700 hover:bg-slate-700/50">
                        <TableHead className="text-slate-300">Nombre</TableHead>
                        <TableHead className="text-slate-300">Email</TableHead>
                        <TableHead className="text-slate-300">Servicio</TableHead>
                        <TableHead className="text-slate-300">Estado</TableHead>
                        <TableHead className="text-slate-300">Fecha</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedQuotations.map((q) => (
                        <TableRow key={q.id} className="border-slate-700 hover:bg-slate-700/50">
                          <TableCell className="font-medium">{q.name}</TableCell>
                          <TableCell className="text-slate-300">{q.email}</TableCell>
                          <TableCell>
                            <span className="px-2 py-1 bg-slate-700 rounded text-sm">
                              {q.serviceType === "software" && "Software"}
                              {q.serviceType === "landing" && "Landing"}
                              {q.serviceType === "web3" && "Web3"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {updatingId === q.id && (
                                <Loader2 className="h-4 w-4 animate-spin text-orange-500" />
                              )}
                              <Select 
                                value={q.status} 
                                onValueChange={(val) => handleStatusChange(q.id, val)}
                                disabled={updatingId === q.id}
                              >
                                <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-slate-700 border-slate-600">
                                  <SelectItem value="new">
                                    <span className="flex items-center gap-2">
                                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                      Nuevo
                                    </span>
                                  </SelectItem>
                                  <SelectItem value="contacted">
                                    <span className="flex items-center gap-2">
                                      <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                                      Contactado
                                    </span>
                                  </SelectItem>
                                  <SelectItem value="in-progress">
                                    <span className="flex items-center gap-2">
                                      <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                                      En Progreso
                                    </span>
                                  </SelectItem>
                                  <SelectItem value="completed">
                                    <span className="flex items-center gap-2">
                                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                      Completado
                                    </span>
                                  </SelectItem>
                                  <SelectItem value="rejected">
                                    <span className="flex items-center gap-2">
                                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                      Rechazado
                                    </span>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </TableCell>
                          <TableCell className="text-slate-400">
                            {new Date(q.createdAt).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Controles de paginación */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                    <div className="text-sm text-slate-400">
                      Mostrando {startIndex + 1} a {Math.min(endIndex, quotations.length)} de {quotations.length}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handlePreviousPage}
                        disabled={currentPage === 1}
                        variant="outline"
                        size="sm"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <div className="flex items-center gap-2 px-3">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                              currentPage === page
                                ? "bg-orange-500 text-white"
                                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>
                      <Button
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages}
                        variant="outline"
                        size="sm"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
