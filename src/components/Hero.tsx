import { Button } from '@/components/ui/button';
import { Flower2, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-white/20 p-4 backdrop-blur-md">
              <Flower2 className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h1 className="mb-6 font-serif text-5xl font-bold text-white sm:text-6xl lg:text-7xl">
            Des Fleurs pour
            <br />
            <span className="relative inline-block">
              Chaque Moment
              <Sparkles className="absolute -right-8 -top-2 h-8 w-8 text-yellow-300 animate-pulse" />
            </span>
          </h1>
          
          <p className="mb-8 max-w-2xl mx-auto text-lg text-white/90 sm:text-xl">
            Découvrez notre collection de bouquets élégants et arrangements floraux 
            soigneusement sélectionnés pour embellir vos plus beaux moments.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="hero"
              size="xl"
              onClick={() => {
                document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Découvrir nos produits
            </Button>
            <Button
              variant="glass"
              size="xl"
              onClick={() => {
                document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Voir les catégories
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

