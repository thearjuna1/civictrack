import Hero from "@/components/Hero";
import Card from "@/components/Card";

const issues = [
  { title: "Broken light", description: "Corridor light not working in the hostel.", image: "/window.svg" },
  { title: "Water leak", description: "Pipe leaking near the mess.", image: "/globe.svg" },
  { title: "Garbage", description: "Waste piling up behind the library.", image: "/file.svg" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {issues.map((issue) => (
          <Card key={issue.title} {...issue} action={{ label: "View details", href: "/dashboard" }} />
        ))}
      </section>
    </>
  );
}