import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  MessageSquare,
  Users,
  Hash,
  Bird,
  Palette,
  Dog,
  Utensils,
  Package,
  BookOpen
} from "lucide-react";

const menuItems = [
  { id: "saludo", label: "Saludos", icon: MessageSquare },
  { id: "familia", label: "Familia", icon: Users },
  { id: "numeros", label: "Números", icon: Hash },
  { id: "aves", label: "Aves", icon: Bird },
  { id: "colores", label: "Colores", icon: Palette },
  { id: "animales", label: "Animales", icon: Dog },
  { id: "alimentos", label: "Alimentos", icon: Utensils },
  { id: "objetos", label: "Objetos", icon: Package },
];

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-200 shadow-sm">
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="bg-primary-600 p-2 rounded-xl text-white">
            <BookOpen size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-secondary-900 leading-tight">
              Freddy Idiomas
            </h1>
            <p className="text-xs text-secondary-500 font-medium uppercase tracking-wider">
              Aprende Ashaninka
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.id}
              to={`/${item.id}`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                  ? "bg-primary-50 text-primary-700 font-semibold shadow-sm"
                  : "text-secondary-600 hover:bg-slate-50 hover:text-secondary-900"
                }`
              }
            >
              <item.icon size={20} className="transition-transform group-hover:scale-110" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-900 rounded-2xl p-4 text-white">
            <p className="text-sm font-medium opacity-80">Progreso</p>
            <div className="mt-2 h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-primary-500 w-1/3 rounded-full" />
            </div>
            <p className="mt-2 text-xs opacity-60">3 de 8 lecciones completadas</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 p-1.5 rounded-lg text-white">
              <BookOpen size={20} />
            </div>
            <span className="font-bold text-secondary-900">Freddy Idiomas</span>
          </div>
          <button
            onClick={toggleMenu}
            className="p-2 text-secondary-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={toggleMenu}
                className="fixed inset-0 bg-secondary-900/40 backdrop-blur-sm z-40 md:hidden"
              />
              <motion.nav
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 w-72 bg-white z-50 md:hidden p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                      <BookOpen size={20} />
                    </div>
                    <span className="font-bold text-secondary-900">Menú</span>
                  </div>
                  <button onClick={toggleMenu} className="p-2 hover:bg-slate-100 rounded-lg">
                    <X size={24} />
                  </button>
                </div>
                <div className="space-y-2">
                  {menuItems.map((item) => (
                    <NavLink
                      key={item.id}
                      to={`/${item.id}`}
                      onClick={toggleMenu}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                          ? "bg-primary-50 text-primary-700 font-semibold"
                          : "text-secondary-600 hover:bg-slate-50"
                        }`
                      }
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
