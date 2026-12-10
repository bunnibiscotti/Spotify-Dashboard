import "../App.css"

export default function Card({ name, image }: any) {
    return (
        <>
            <div className="flex items-center border-b border-white/10 px-4 py-3 text-sm text-white hover:bg-white/10">
                <div className="flex w-full justify-around text-center">
                        <div className="flex-1">
                            <img src={image} alt="" />
                            {name}
                        </div>
                        <div className="flex-1">
                            <p>ALBUM</p>
                        </div>
                        <div className="flex-1">
                            <p>TIME</p>
                        </div>
                    </div>
            </div>
        </>
    )
}