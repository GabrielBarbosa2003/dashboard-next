import SideNav from "@/app/ui/dashboard/sidenav";

// o arquivo de layout é um arquivo especial no next, ele é compartilhado por várias páginas(pode ser criado global, ou só pra tal rota, como aqui,
// ele é unico para a rota de /dashboard)

// isso se chama partial rendering, que preserva client-side react state no layout na transiçao entre telas

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}
