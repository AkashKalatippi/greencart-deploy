import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

const NewsLetter = () => {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setError("");
        setSubscribed(true);
        setEmail("");

        // You can integrate backend/API logic here
    };

    return (
        <div className="flex flex-col items-center justify-center text-center space-y-4 mt-24 pb-20 px-4 bg-gradient-to-b from-white to-gray-100 rounded-xl shadow-xl">
            <h1 className="md:text-4xl text-2xl font-semibold text-gray-800">
                Never Miss a Deal!
            </h1>
            <p className="md:text-lg text-gray-600 max-w-xl">
                Subscribe to get the latest offers, new arrivals, and exclusive discounts directly in your inbox.
            </p>

            {subscribed ? (
                <div className="flex items-center gap-2 text-green-600 font-medium">
                    <CheckCircle2 size={20} /> You’ve successfully subscribed!
                </div>
            ) : (
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row items-center justify-center w-full max-w-xl gap-2 mt-4"
                >
                    <div className="relative w-full">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-primary text-gray-700"
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-semibold rounded-md hover:bg-primary-dull transition-all duration-300"
                    >
                        Subscribe
                    </button>
                </form>
            )}

            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            <p className="text-xs text-gray-400 pt-2">
                We respect your privacy. Unsubscribe at any time.
            </p>
        </div>
    );
};

export default NewsLetter;
