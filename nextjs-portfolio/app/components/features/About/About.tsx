import { Content, Header } from "./components";

export function About() {
	return (
		<div id="about" className="flex items-center justify-center py-20">
			<div className="content-container md:w-4xl lg:w-6xl xl:w-7xl">
				<div className="relative">
					<Header />
					<Content />
				</div>
			</div>
		</div>
	);
}
