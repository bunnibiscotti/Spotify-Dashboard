import "../App.css"

export default function Card({ name, artist, image, altImage, album, time }: any) {
    return (
        <>
            <div className="flex items-center border-b border-white/10 px-4 py-3 text-sm text-white hover:bg-white/10">
                <div className="flex w-full justify-around text-center">
                        <div className="flex-1">
                            <img src={image} alt={altImage} className=""/>
                            <div className="">{ name }</div>
                            <div className="">{ artist }</div>
                        </div>
                        <div className="flex-1">
                            <p>{ album }</p>
                        </div>
                        <div className="flex-1">
                            <p>{ time }</p>
                        </div>
                    </div>
            </div>
        </>
    )
}