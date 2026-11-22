import { useState, useRef } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate, Link } from "react-router-dom";
import { LogoIcon } from "../icons/logoIcon";

export function Signup() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const navigate = useNavigate();

    async function signup(e?: React.FormEvent) {
        if (e) e.preventDefault();
        const username = usernameRef.current?.value?.trim();
        const email = emailRef.current?.value?.trim();
        const password = passwordRef.current?.value;

        if (!username || !email || !password) {
            setError("Please fill in all fields");
            return;
        }

        if (username.length < 3 || username.length > 30) {
            setError("Username must be between 3 and 30 characters");
            return;
        }

        if (email.length < 10) {
            setError("email must be at least 10 characters");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            await axios.post(BACKEND_URL + "/api/v1/signup", {
                username,
                email,
                password
            });

            setSuccess("Account created successfully! Redirecting to sign in...");
            setTimeout(() => {
                navigate("/signin");
            }, 1200);
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.data?.msg) {
                setError(err.response.data.msg);
            } else {
                setError("Signup failed. Please try again.");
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

                <h1 className="text-xl font-semibold text-gray-800 mb-1">Create an account</h1>
                <p className="text-sm text-gray-500 mb-6">Start collecting and organizing your digital resources</p>

                {error && (
                    <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 p-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg">
                        {success}
                    </div>
                )}

                <form onSubmit={signup} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">USERNAME</label>
                        <Input ref={usernameRef} placeholder="Choose a username" autoComplete="off" type="text" />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">EMAIL</label>
                        <Input ref={emailRef} placeholder="Enter your Email Id" type="email" />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">PASSWORD</label>
                        <Input ref={passwordRef} type="password" placeholder="Choose a password (min 6 chars)" />
                    </div>

                    <div className="pt-2">
                        <Button
                            type="submit"
                            loading={loading}
                            variant="primary"
                            size="md"
                            text={loading ? "Creating account..." : "Sign Up"}
                            fullWidth={true}
                        />
                    </div>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link to="/signin" className="text-purple-700 font-semibold hover:underline">
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
}