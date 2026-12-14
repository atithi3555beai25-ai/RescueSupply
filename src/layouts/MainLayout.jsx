import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
    return (
        <>
            <Navbar />

            <Suspense
                fallback={
                    <main
                        className="page"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        <p>Loading page...</p>
                    </main>
                }
            >
                <Outlet />
            </Suspense>

            <Footer />
        </>
    );
}

export default MainLayout;
