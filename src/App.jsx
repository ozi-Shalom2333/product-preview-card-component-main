import Button from "./components/Button";

const App = () => {
  return (
    <main className="min-h-screen bg-neutral-cream flex items-center justify-center px-4 py-6">
      <section className="bg-neutral-white rounded-xl overflow-hidden shadow-lg max-w-9/10 md:max-w-2xl md:flex">
    
        <picture className="md:w-1/2">
          <source media="(min-width:768px)" srcSet="/images/image-product-desktop.jpg" />
          <img
            src="/images/image-product-mobile.jpg"
            alt="Gabrielle Essence Eau De Parfum"
            className="w-full h-full object-cover"
          />
        </picture>

        <div className="p-6 md:p-8 flex flex-col justify-between gap-4 md:w-1/2">
          <p className="font-body text-xs md:text-sm text-neutral-grey tracking-[0.2em] uppercase">
            Perfume
          </p>
          <h1 className="font-heading font-bold text-2xl md:text-4xl text-neutral-dark">
            Gabrielle Essence Eau De Parfum
          </h1>
          <p className="font-body text-sm text-neutral-grey leading-relaxed">
            A floral, solar and voluptuous interpretation composed by Olivier Polge, Perfumer-Creator for the House of CHANEL.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-heading text-2xl md:text-3xl font-bold text-primary">
              $149.99
            </span>
            <span className="font-body text-sm text-neutral-grey line-through">
              $169.99
            </span>
          </div>
          <Button />
        </div>
      </section>
    </main>
  );
};

export default App;
