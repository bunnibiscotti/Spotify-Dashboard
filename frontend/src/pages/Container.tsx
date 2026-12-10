export default function Container({ children }: any) {
    return (
        <>
            <section className="content">
                { children }
            </section>
        </>
    )
}