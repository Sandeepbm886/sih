// components/AdminGuard.jsx
"use client";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function AdminGuard({ children }) {
    const { isLoaded, isSignedIn, user } = useUser();
    const router = useRouter();

    const [checking, setChecking] = useState(true);

    useEffect(() => {
        if (!isLoaded) return; // wait for clerk to load

        // if not signed in, redirect to sign-in and preserve redirect url
        if (!isSignedIn) {
            router.replace(`/sign-in?redirect_url=${encodeURIComponent("/home/dashboard")}`);
            return;
        }

        // get email from Clerk user object
        const email =
            user?.primaryEmailAddress?.emailAddress ||
            user?.emailAddresses?.[0]?.emailAddress ||
            null;

        if (!email) {
            // if no email, treat as not admin
            router.replace("/students/dashboard");
            return;
        }

        // check admin via API
        (async () => {
            try {
                const res = await fetch(`/api/check-admin?email=${encodeURIComponent(email)}`, {
                    cache: "no-store",
                });
                if (!res.ok) {
                    // on error, be conservative and treat as non-admin
                    router.replace("/students/dashboard");
                    return;
                }
                const data = await res.json();
                if (!data.isAdmin) {
                    router.replace("/students/dashboard");
                    return;
                }

                // user is admin -> allow render
                setChecking(false);
            } catch (err) {
                console.error("admin check failed:", err);
                router.replace("/students/dashboard");
            }
        })();
    }, [isLoaded, isSignedIn, user, router]);

    if (!isLoaded || checking) {
        // show loading skeleton / spinner while checking
        return (
            <div className="h-56 flex items-center justify-center">
                <span>Checking access…</span>
            </div>
        );
    }

    // allowed -> render admin UI
    return <>{children}</>;
}
