import Navigation from "@/components/Navigation";

function MainLayout({children}) {
    return (
        <div className="flex">
        <Navigation/>
        <main className="flex-1 ml-[250px] my-5 justify-center flex">
            <div className="max-w-4xl w-full h-screen">
                {children}
            </div>
        </main>
        </div>
    )
}

export default MainLayout;