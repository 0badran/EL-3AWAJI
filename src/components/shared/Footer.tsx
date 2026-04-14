import links from "@/router/links";
import { Link, NavLink } from "react-router";
import Image from "./Image";
import logo from "@/assets/images/logo.svg";
import { Separator } from "../ui/separator";

export default function Footer() {
	return (
		<footer className="bg-wallpaper py-10 mt-auto">
			<div
				className="container bg-background p-5 rounded-4xl"
				data-aos="fade-up" // animate container from bottom
			>
				{/* Logo and links */}
				<div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
					<Link to="/" data-aos="fade-down">
						<Image
							src={logo}
							className="max-w-25 lg:max-w-35"
							alt="لوجو الموقع"
						/>
					</Link>

					<ul className="flex flex-wrap text-center justify-center gap-2 sm:gap-6">
						{links.map((link, i) => (
							<li
								key={link.name}
								data-aos="fade-up"
								data-aos-delay={i * 90} // staggered delay for each link
							>
								<NavLink
									to={link.href}
									className={({ isActive }) =>
										[
											"flex text-xs text-nowrap sm:text-base items-center gap-2 hover:font-bold transition-all duration-300",
											isActive ? "font-bold *:stroke-3" : "",
										].join(" ")
									}
								>
									<link.icon className="size-3 sm:size-5" />
									<span>{link.name}</span>
								</NavLink>
							</li>
						))}
					</ul>
				</div>

				<Separator />

				{/* Footer bottom */}
				<div
					className="flex flex-col sm:flex-row gap-3 items-center justify-between font-medium text-xs sm:text-sm"
					data-aos="fade-up"
				>
					<p>جميع الحقوق محفوظة - العواجــي</p>
					<div>
						<Link to="/privacy-policy">سيــاسة الخصوصية</Link> •{" "}
						<Link to="/terms-conditions">الشـــروط و الأحكــــام</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
