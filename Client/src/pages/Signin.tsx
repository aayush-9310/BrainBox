import { useState, useRef } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate, Link } from "react-router-dom";
import { LogoIcon } from "../icons/logoIcon";

export function Signin() {
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    async function signin(e?: React.FormEvent) {
        if (e) e.preventDefault();
        const email = emailRef.current?.value?.trim();
        const password = passwordRef.current?.value;

        if (!email || !password) {
            setError("Please fill in both fields");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
                email,
                password
            });

            const jwt = response.data.token;
            localStorage.setItem("token", jwt);
            if (response.data.email) {
                localStorage.setItem("email", response.data.email);
            }
            navigate("/dashboard");
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.data?.msg) {
                setError(err.response.data.msg);
            } else {
                setError("Incorrect credentials or server unavailable");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-gray-100 p-4">
            <div className="flex w-full max-w-sm flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center justify-center gap-2 mb-6 text-2xl font-bold text-gray-800">
                    <LogoIcon />
                    <span>BrainBox</span>
                </div>

                <h1 className="text-xl font-semibold text-gray-800 mb-1">Welcome back</h1>
                <p className="text-sm text-gray-500 mb-6">Enter your credentials to access your second brain</p>

                {error && (
                    <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={signin} autoComplete="off" className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">EMAIL</label>
                        <Input
                            ref={emailRef}
                            placeholder="Enter your email"
                            autoComplete="on"
                            type="email"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">PASSWORD</label>
                        <Input
                            ref={passwordRef}
                            type="password"
                            placeholder="Enter your password"
                            autoComplete="new-password"
                        />
                    </div>

                    <div className="pt-2">
                        <Button
                            type="submit"
                            loading={loading}
                            variant="primary"
                            size="md"
                            text={loading ? "Signing in..." : "Sign In"}
                            fullWidth={true}
                        />
                    </div>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-purple-700 font-semibold hover:underline">
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}
