import { Logo } from "../icons/Logo"

export function Header() {
    return <>
        <div className="flex justify-between mx-1 my-4 px-4 py-8 text-4xl bg-yellow-400 border-4 rounded-2xl mt-1 shadow-emerald-400 shadow-2xl">
            <div className="flex">
                <div><Logo/></div>
                <div className="mt-2 ml-3">SpeeKo</div>
            </div>

            <div>
                Profile
            </div>
        </div>
    </>
}