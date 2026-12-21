export function NavBar() {
    return (
        <nav className="flex gap-6 p-4">

            <a href="/Your_Closet" className="hover:text-blue-600 font-medium ">
                Closet
            </a>
          <a href ="/Sets" className="hover:text-blue-600 font-medium"> Sets </a>
          <a href = "/Saved" className="hover:text-blue-600 font-medium">Saved</a>
        </nav>
    )
}