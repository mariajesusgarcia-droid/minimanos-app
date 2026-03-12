import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Clock,
  Recycle,
  FileText,
  Palette,
  Leaf,
  Baby,
  Sparkles,
  Gamepad2,
  Gift,
  ChevronRight,
  Filter,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { CRAFTS } from './data';
import { AgeRange, Material, CraftType, Craft } from './types';

const AGE_FILTERS: { label: string; value: AgeRange; color: string }[] = [
  { label: '0-2 años', value: '0-2', color: 'bg-rose-400' },
  { label: '3-5 años', value: '3-5', color: 'bg-amber-400' },
  { label: '6+ años', value: '6+', color: 'bg-emerald-400' },
];

const MATERIAL_FILTERS: { label: string; value: Material; icon: any; color: string }[] = [
  { label: 'Reciclados', value: 'Reciclados', icon: Recycle, color: 'bg-blue-400' },
  { label: 'Papel', value: 'Papel', icon: FileText, color: 'bg-orange-400' },
  { label: 'Pintura', value: 'Pintura', icon: Palette, color: 'bg-purple-400' },
  { label: 'Naturaleza', value: 'Naturaleza', icon: Leaf, color: 'bg-lime-400' },
];

const TYPE_FILTERS: { label: string; value: CraftType; icon: any; color: string }[] = [
  { label: 'Sensorial', value: 'Sensorial', icon: Baby, color: 'bg-pink-400' },
  { label: 'Decoración', value: 'Decoración', icon: Sparkles, color: 'bg-indigo-400' },
  { label: 'Juego', value: 'Juego', icon: Gamepad2, color: 'bg-cyan-400' },
  { label: 'Regalo', value: 'Regalo', icon: Gift, color: 'bg-red-400' },
];

export default function App() {
  const [selectedAge, setSelectedAge] = useState<AgeRange | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [selectedType, setSelectedType] = useState<CraftType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCraft, setSelectedCraft] = useState<Craft | null>(null);

  const filteredCrafts = useMemo(() => {
    return CRAFTS.filter(craft => {
      const matchesAge = !selectedAge || craft.age === selectedAge;
      const matchesMaterial = !selectedMaterial || craft.material === selectedMaterial;
      const matchesType = !selectedType || craft.type === selectedType;
      const matchesSearch = craft.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        craft.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesAge && matchesMaterial && matchesType && matchesSearch;
    });
  }, [selectedAge, selectedMaterial, selectedType, searchQuery]);

  const resetFilters = () => {
    setSelectedAge(null);
    setSelectedMaterial(null);
    setSelectedType(null);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-white text-zinc-800 font-sans selection:bg-amber-200">
      <AnimatePresence mode="wait">
        {!selectedCraft ? (
          <motion.div
            key="catalog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-6 py-4">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-10 h-10 bg-amber-400 rounded-[1rem] flex items-center justify-center shadow-lg shadow-amber-200">
                    <Sparkles className="text-white w-6 h-6" />
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-zinc-900">MiniManos</h1>
                </motion.div>

                <div className="relative hidden md:block w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Buscar manualidad..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-zinc-50 border-none rounded-[1.5rem] focus:ring-2 focus:ring-amber-400 transition-all outline-none text-sm"
                  />
                </div>
              </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-12">
              {/* Hero Section */}
              <section className="mb-16 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl md:text-5xl font-extrabold mb-4 text-zinc-900"
                >
                  ¿Qué vamos a crear <span className="text-amber-500 underline decoration-wavy underline-offset-8">hoy</span>?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-zinc-500 text-lg max-w-xl mx-auto"
                >
                  Descubre cientos de manualidades divertidas, fáciles y creativas para los más pequeños de la casa.
                </motion.p>
              </section>

              {/* Visual Filters (Bubbles) */}
              <section className="mb-12 space-y-8">
                {/* Age Bubbles */}
                <div className="flex flex-wrap justify-center gap-4">
                  {AGE_FILTERS.map((filter, idx) => (
                    <motion.button
                      key={filter.value}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedAge(selectedAge === filter.value ? null : filter.value)}
                      className={`
                        px-6 py-3 rounded-[2rem] font-bold text-sm transition-all duration-300 flex items-center gap-2
                        ${selectedAge === filter.value
                          ? `${filter.color} text-white shadow-xl scale-105`
                          : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100'}
                      `}
                    >
                      {filter.label}
                    </motion.button>
                  ))}
                </div>

                {/* Material & Type Bubbles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-4 flex items-center gap-2">
                      <Filter className="w-3 h-3" /> Materiales
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {MATERIAL_FILTERS.map((filter) => (
                        <button
                          key={filter.value}
                          onClick={() => setSelectedMaterial(selectedMaterial === filter.value ? null : filter.value)}
                          className={`
                            flex items-center gap-2 px-4 py-2 rounded-[1.5rem] text-sm font-medium transition-all
                            ${selectedMaterial === filter.value
                              ? `${filter.color} text-white shadow-lg`
                              : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100'}
                          `}
                        >
                          <filter.icon className="w-4 h-4" />
                          {filter.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-4 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" /> Tipo de Actividad
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {TYPE_FILTERS.map((filter) => (
                        <button
                          key={filter.value}
                          onClick={() => setSelectedType(selectedType === filter.value ? null : filter.value)}
                          className={`
                            flex items-center gap-2 px-4 py-2 rounded-[1.5rem] text-sm font-medium transition-all
                            ${selectedType === filter.value
                              ? `${filter.color} text-white shadow-lg`
                              : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100'}
                          `}
                        >
                          <filter.icon className="w-4 h-4" />
                          {filter.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Results Header */}
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-zinc-900">
                  {filteredCrafts.length} {filteredCrafts.length === 1 ? 'manualidad encontrada' : 'manualidades encontradas'}
                </h3>
                {(selectedAge || selectedMaterial || selectedType || searchQuery) && (
                  <button
                    onClick={resetFilters}
                    className="text-sm font-medium text-amber-600 hover:text-amber-700 underline underline-offset-4"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>

              {/* Craft Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                  {filteredCrafts.map((craft) => (
                    <motion.div
                      layout
                      key={craft.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={() => setSelectedCraft(craft)}
                      className="cursor-pointer"
                    >
                      <CraftCard craft={craft} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {filteredCrafts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20 bg-zinc-50 rounded-[2rem] border-2 border-dashed border-zinc-200"
                >
                  <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-zinc-400 w-8 h-8" />
                  </div>
                  <p className="text-zinc-500 font-medium">No encontramos manualidades con esos filtros.</p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 text-amber-600 font-bold hover:underline"
                  >
                    Ver todas las manualidades
                  </button>
                </motion.div>
              )}
            </main>
          </motion.div>
        ) : (
          <CraftDetail craft={selectedCraft} onBack={() => setSelectedCraft(null)} />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-zinc-50 py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-amber-400 rounded-[0.75rem] flex items-center justify-center">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-zinc-900">MiniManos</span>
          </div>
          <p className="text-zinc-400 text-sm">© 2026 MiniManos. Hecho con ❤️ para pequeños artistas.</p>
        </div>
      </footer>
    </div>
  );
}

function CraftCard({ craft }: { craft: Craft }) {
  const materialIcon = useMemo(() => {
    const filter = MATERIAL_FILTERS.find(f => f.value === craft.material);
    return filter ? <filter.icon className="w-4 h-4" /> : null;
  }, [craft.material]);

  const ageColor = useMemo(() => {
    return AGE_FILTERS.find(f => f.value === craft.age)?.color || 'bg-zinc-400';
  }, [craft.age]);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group h-full bg-white rounded-[2rem] overflow-hidden border border-zinc-100 shadow-sm hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={craft.imageUrl}
          alt={craft.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`${ageColor} text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>
            {craft.age}
          </span>
          <span className="bg-white/90 backdrop-blur-sm text-zinc-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
            {materialIcon}
            {craft.material}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-zinc-800 shadow-lg">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 text-zinc-400 text-xs font-bold mb-2 uppercase tracking-widest">
          <Clock className="w-3 h-3" />
          {craft.time}
        </div>
        <h4 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-amber-500 transition-colors">
          {craft.title}
        </h4>
        <p className="text-zinc-500 text-sm line-clamp-2 leading-relaxed">
          {craft.description}
        </p>
      </div>
    </motion.div>
  );
}

function CraftDetail({ craft, onBack }: { craft: Craft; onBack: () => void }) {
  const ageColor = useMemo(() => {
    return AGE_FILTERS.find(f => f.value === craft.age)?.color || 'bg-zinc-400';
  }, [craft.age]);

  const materialColor = useMemo(() => {
    return MATERIAL_FILTERS.find(f => f.value === craft.material)?.color || 'bg-zinc-400';
  }, [craft.material]);

  const typeColor = useMemo(() => {
    return TYPE_FILTERS.find(f => f.value === craft.type)?.color || 'bg-zinc-400';
  }, [craft.type]);

  return (
    <motion.div
      key="detail"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="max-w-4xl mx-auto px-6 py-12"
    >
      {/* Header with back button */}
      <div className="flex items-center gap-6 mb-12">
        <button
          onClick={onBack}
          className="w-12 h-12 bg-white border border-zinc-100 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        >
          <ArrowLeft className="w-6 h-6 text-zinc-600" />
        </button>
        <div>
          <div className="flex gap-2 mb-2">
            <span className={`${ageColor} text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>
              {craft.age}
            </span>
            <span className={`${typeColor} text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>
              {craft.type}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-900">{craft.title}</h2>
        </div>
      </div>

      {/* Multimedia Section */}
      <div className="mb-12">
        <div className="relative aspect-video bg-zinc-100 rounded-[2rem] overflow-hidden shadow-xl shadow-zinc-200/50">
          <video
            className="w-full h-full object-cover"
            controls
            autoPlay
            muted
            loop
            src={craft.videoUrl}
          />
        </div>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Column - Description and Steps */}
        <div className="md:col-span-2 space-y-12">
          <section>
            <h3 className="text-xl font-bold text-zinc-900 mb-4">¿De qué trata?</h3>
            <p className="text-zinc-600 text-lg leading-relaxed">
              {craft.longDescription}
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-zinc-900 mb-6">Paso a paso</h3>
            <div className="space-y-6">
              {craft.instructions.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-zinc-400 text-xs mb-1 uppercase tracking-widest">Paso {idx + 1}</p>
                    <p className="text-zinc-700 leading-relaxed">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column - Materials and Stats */}
        <div className="space-y-10">
          <aside className="bg-zinc-50 rounded-[2rem] p-8">
            <h3 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" /> Tiempo: {craft.time}
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 px-2">Materiales Necesarios</h4>
                <div className="flex flex-wrap gap-2">
                  {craft.materialsList.map((material, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-sm font-medium text-zinc-600 shadow-sm"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 px-2">Material Principal</h4>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${materialColor} rounded-full text-sm font-bold text-white shadow-lg`}>
                  <Recycle className="w-4 h-4" />
                  {craft.material}
                </div>
              </div>
            </div>
          </aside>

          <div className="bg-amber-400 rounded-[2rem] p-8 text-white">
            <Sparkles className="w-8 h-8 mb-4" />
            <h3 className="text-xl font-bold mb-2">¡Consejo de MiniManos!</h3>
            <p className="text-amber-50 text-sm leading-relaxed">
              No te preocupes si no queda perfecto a la primera. ¡Lo más divertido es el proceso de crear algo con tus propias manos!
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
