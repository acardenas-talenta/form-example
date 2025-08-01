export type Props = {
  cities: number[];
  onChange: (cities: number[]) => void;
};

const citiesMap: Record<string, string> = {
  "1": "Cali",
  "2": "Medellín",
  "3": "Bogotá",
};

export const Cities: React.FC<Props> = ({ cities, onChange }) => {
  const onAddHandler = (city: number) => {
    if (cities.includes(city)) return;
    onChange([...cities, city]);
  };

  const onRemoveHandler = (city: number) => {
    onChange(cities.filter((c) => c !== city));
  };

  return (
    <div>
      <div>
        <select onChange={(e) => onAddHandler(Number(e.target.value))}>
          <option value="">Select a city</option>
          <option
            onChange={() => {
              onAddHandler(1);
            }}
            value="1"
          >
            Cali
          </option>
          <option
            onChange={() => {
              onAddHandler(2);
            }}
            value="2"
          >
            Medellín
          </option>
          <option
            onChange={() => {
              onAddHandler(3);
            }}
            value="3"
          >
            Bogotá
          </option>
        </select>

        {cities.map((city) => (
          <div>
            {citiesMap[city.toString()]}
            <button onClick={() => onRemoveHandler(city)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
};
