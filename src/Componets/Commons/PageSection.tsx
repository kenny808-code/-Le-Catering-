import { aboutData, menuData } from "../../Data/SectionData";


interface PageSectionProps {
  variant: "about" | "menu";
}

function PageSection({ variant }: PageSectionProps) {
  switch (variant) {
    case "about":
      return (
        <><section className="flex flex-col md:flex-row items-center justify-center px-8 py-4 gap-10 md:px-1 max-w-6xl mx-auto scroll-smooth">
          <div className="hidden lg:block md:block">
            <img
              src={aboutData.imageUrl}
              alt={aboutData.title}
              className="opacity-75 rounded-xs lg:w-130 md:w-90 object-cover" />
          </div>

          <div className="w-full md:w-1/2 text-center md:text-left lg:px-4">
            <h2 className="text-3xl lg:text-4xl mb-2 text-center font-serif tracking-[0.15em] py-10">{aboutData.title}</h2>
            <p className="tracking-[0.3em] text-black font-serif mb-6 text-center">
              {aboutData.subtitle}
            </p>
            <p className="mb-4 text-black leading-relaxed font-serif text-left">
              {aboutData.description1}
            </p>
            <p className="block lg:block text-gray-500 leading-relaxed font-serif md:hidden text-left">
              {aboutData.description2}
            </p>

          </div>

        </section><hr className="border-gray-200 mt-18" /></>
      );
  case "menu":
  return (
    <section className="flex flex-col lg:flex-row items-start justify-center px-8 md:px-1 py-1 gap-10">
      {/* Left content */}
      <div className="w-full lg:w-1/2">
        <h2 className="text-4xl md:text-4xl lg:text-center mb-2 text-center font-serif tracking-[0.15em] py-10">
          {menuData.title}
        </h2> 

        <div className="space-y-6">
          {menuData.items.map((item, index) => (
            <div key={index}>
              <h3 className="text-xl font-serif tracking-[0.2em] py-6">{item.name}</h3>
              <p className="text-gray-500 text-sm font-serif tracking-[0.05em]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right image */}
      <div className="w-full lg:w-1/2">
        <img
          src={menuData.imageUrl}
          alt={menuData.title}
          className="rounded-xs opacity-75"
        />
      </div>
    </section>
  );


    default:
      return null;
  }
}

export default PageSection;

