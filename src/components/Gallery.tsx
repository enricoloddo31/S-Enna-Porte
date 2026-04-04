export default function Gallery() {
  const images = [
    {
      src: './images/Noragugume.jpeg',
      alt: 'Realizzazione S\'Enna Porte 1'
    },
    {
      src: './images/WhatsApp Image 2019-12-20 at 15.49.15.jpeg',
      alt: 'Realizzazione S\'Enna Porte 2'
    },
    {
      src: './images/WhatsApp Image 2020-11-18 at 14.58.44.jpeg',
      alt: 'Realizzazione S\'Enna Porte 3'
    },
    {
      src: './images/WhatsApp Image 2023-01-25 at 22.04.27.jpeg',
      alt: 'Realizzazione S\'Enna Porte 4'
    },
    {
      src: './images/af motors Cagliari -Sestu.jpeg',
      alt: 'Realizzazione S\'Enna Porte 5'
    },
    {
      src: './images/311710710_545371590926451_8596027630762339045_n.jpg',
      alt: 'Realizzazione S\'Enna Porte 6'
    }
  ];

  return (
    <section id="realizzazioni" className="py-22 bg-dark-bg text-white">
      <div className="container mx-auto max-w-[1180px] px-4">
        <h2 className="text-center mb-4 text-4xl font-bold text-white">
          Alcune nostre <span className="text-neon-green">realizzazioni</span>
        </h2>
        <p className="text-center max-w-[760px] mx-auto mb-12 text-gray-400 text-[17px]">
          Lavori reali eseguiti per abitazioni, attività commerciali e strutture industriali.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl min-h-[260px] group cursor-pointer border border-white/10 hover:border-neon-green/50 transition-all"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 opacity-80 group-hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
