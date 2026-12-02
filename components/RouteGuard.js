
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { isAuthenticated } from "../lib/authenticate";
import { getFavourites } from "../lib/userData";

const PUBLIC_PATHS = ["/login", "/register", "/about"];

export default function RouteGuard({ children }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);
    const [, setFavouritesList] = useAtom(favouritesAtom);

    async function updateAtom() {
        if (isAuthenticated()) {
            setFavouritesList(await getFavourites());
        }
    }

    useEffect(() => {
        updateAtom();

        authCheck(router.asPath);

        function hideContent() {
            setAuthorized(false);
        }

        router.events.on("routeChangeStart", hideContent);
        router.events.on("routeChangeComplete", authCheck);

        return () => {
            router.events.off("routeChangeStart", hideContent);
            router.events.off("routeChangeComplete", authCheck);
        };
    }, []);

    function authCheck(url) {
        const path = url.split("?")[0];

        if (!isAuthenticated() && !PUBLIC_PATHS.includes(path)) {
            setAuthorized(false);
            router.push("/login");
        } else {
            setAuthorized(true);
        }
    }

    return authorized ? children : null;
}
