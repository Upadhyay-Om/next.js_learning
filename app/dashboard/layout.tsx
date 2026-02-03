import { MainNav } from "@/components/main-nav"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Noise texture */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-0" />
      
      {/* Sidebar - hidden on mobile, visible on md+ */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-shrink-0 relative z-10">
        <MainNav />
      </aside>

      {/* Main content area */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8 max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  )
}
