const materials = [
  {
    name: "Wood",
    images: [
      "https://jumanji.livspace-cdn.com/magazine/wp-content/uploads/sites/2/2020/08/26142444/Wood-Materials-Solid-Wood.jpg",
      "https://media.designcafe.com/wp-content/uploads/2021/07/01124348/wood-material-for-your-home.jpg",
    ],
  },
  {
    name: "Tiles",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIu3ImcSIijXvmKi1ghI_AvIuxIXnLodrEiA&s",
      "https://i.pinimg.com/736x/43/c0/5f/43c05f1189c02595b15223e22c9cc530.jpg",
    ],
  },
  {
    name: "Paint",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2BLTynbKQhO5K-zLGmYx0ZxS45Aqmsm8Rjw&s",
      "https://img.freepik.com/premium-photo/empty-room-color-year_46483-71.jpg",
    ],
  },
  {
    name: "Lighting",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIF7b7LiZrn1nOlOml4VVdbgLv-xgwRCCehQ&s",
      "https://musedesign.ae/wp-content/uploads/2022/03/Colorful-LED-Lights.jpeg",
    ],
  },
];

export default function Materials() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-semibold mb-10">Materials</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {materials.map((item) => (
          <div key={item.name}>
            <h3 className="text-xl font-semibold mb-4">{item.name}</h3>

            <div className="grid grid-cols-2 gap-4">
              {item.images.map((img, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl shadow hover:shadow-lg transition"
                >
                  <img
                    src={img}
                    alt={`${item.name} ${index + 1}`}
                    className="h-40 w-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
