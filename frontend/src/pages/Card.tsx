import "../App.css"

export default function Card({ name }: any) {
    return (
        <>
            <div className="flex items-center border-b border-white/10 px-4 py-3 text-sm text-white hover:bg-white/10">
                {name}
            </div>
        </>
    )
}