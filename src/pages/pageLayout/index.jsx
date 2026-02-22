import { Outlet } from "react-router";


export function PageLayout() {
    return (
        <>
            <main>
                <Outlet />
            </main>
            <footer>

            </footer>
        </>
    );
}