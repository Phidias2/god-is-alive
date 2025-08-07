export default function Card({ item }) {
    return (
        <div>
            <img
                src={item.img}
                alt={item.title}
                className="w-full h-40 object-cover"
            />
            <div className="p-4">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
            </div>
        </div>

    )
} 