import logo from "@/assets/images/logo.svg";
import links from "@/router/links";
import { Menu, MousePointerClick } from "lucide-react";
import { Link, NavLink } from "react-router";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import Image from "./Image";
import { cn } from "@/lib/utils";

export default function Navbar({ shadow = true }: { shadow?: boolean }) {
	return (
		<div className="mb-20 md:mb-30">
			<header
				className={cn(
					"fixed top-0 z-50 w-full bg-background",
					shadow && "shadow-lg"
				)}
			>
				{/* Desktop Navigation Links (Center) */}
				<nav className="flex min-h-20 md:min-h-30 gap-3 items-center justify-between container">
					<Link to="/">
						<Image
							src={logo}
							className="max-w-25 lg:max-w-35"
							alt="لوجو الموقع"
						/>
					</Link>

					<ul className="md:flex hidden gap-x-4 lg:gap-x-6">
						{links.map((link) => (
							<li key={link.name}>
								<NavLink
									to={link.href}
									className={({ isActive }) =>
										[
											"flex text-sm text-nowrap lg:text-base items-center gap-2 hover:font-bold transition-all duration-300",
											isActive ? "font-bold *:stroke-3" : "",
										].join(" ")
									}
								>
									<link.icon size={18} />
									<span>{link.name}</span>
								</NavLink>
							</li>
						))}
					</ul>

					{/* CTA and Mobile Menu Button (Left side in RTL) */}
					<div className="flex items-center gap-3">
						<Button className="hidden lg:inline-flex rounded-full px-5!">
							طلب تواصل <MousePointerClick size={16} />
						</Button>

						{/* Mobile */}
						<div className="block md:hidden">
							<Sheet>
								<SheetTrigger>
									<Menu />
								</SheetTrigger>
								<SheetContent className="px-4">
									<ul className="mt-10">
										{links.map((link) => (
											<li key={link.name}>
												<NavLink
													to={link.href}
													className={({ isActive }) =>
														[
															"flex py-2 items-center gap-2 hover:font-bold transition-all duration-300",
															isActive ? "font-bold *:stroke-3" : "",
														].join(" ")
													}
												>
													<link.icon size={18} />
													<span>{link.name}</span>
												</NavLink>
											</li>
										))}
									</ul>

									<Button className="flex rounded-md">
										طلب تواصل <MousePointerClick size={16} />
									</Button>
								</SheetContent>
							</Sheet>
						</div>
					</div>
				</nav>
			</header>
		</div>
	);
}
