import { useParams } from "react-router-dom";

export default function CityDetails() {
  const { name } = useParams();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        Explore {name.charAt(0).toUpperCase() + name.slice(1)}
      </h2>
      <p>Details about {name} will appear here soon...</p>
    </div>
  );
}
