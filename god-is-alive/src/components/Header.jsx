import React from "react";
import { Search } from "lucide-react";
import Button from "./Button";
import Input from "./Input";
import { Link, useNavigate, useLocation } from "react-router-dom";
export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    return (
        <header className="flex justify-between items-center px-8 py-4 border-b">
            <div className="text-xl font-bold">GodIsAlive</div>
            <nav className="space-x-6 text-sm font-medium hidden md:flex">
                <Link to="/">Home</Link>
                <Link to="/categories">Categories</Link>
                <Link to="/about">About Us</Link>
                <Link href="/contact">Contact</Link>
            </nav>
            <div className="flex items-center gap-2">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                        type="text"
                        placeholder="Search"
                        className="pl-8 pr-4 h-9 w-48"
                    />
                </div>
                <Button variant="secondary" onClick={()=>navigate("/login")}>Log In</Button>
                <Button onClick={()=>navigate("/register")}>Sign Up</Button>
            </div>
        </header>
    )
}