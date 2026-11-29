import { createFileRoute } from "@tanstack/react-router"
import { OGFrame } from "./-frame"

export const Route = createFileRoute("/og/home")({
	component: HomeOGTemplate,
})

function HomeOGTemplate() {
	return (
		<OGFrame>
			<div>
				<div className="flex items-center justify-between">
					<span className="text-[80px] font-bold leading-[1] tracking-[0.02em] text-white uppercase">JAVA</span>
					<span className="text-[80px] font-bold leading-[1] tracking-[0.02em] text-white uppercase">INSTITUTE</span>
				</div>
				<div className="mt-6 flex flex-col gap-2 text-[26px] tracking-[0.15em] text-white/50 uppercase">
					<div className="flex justify-between">
						<span>VARIABLES</span>
						<span>STRINGS</span>
						<span>LOOPS</span>
						<span>ARRAYS</span>
					</div>
					<div className="flex justify-between">
						<span>METHODS</span>
						<span>CLASSES</span>
						<span>RECORDS</span>
						<span>INTERFACES</span>
					</div>
					<div className="flex justify-between">
						<span>GENERICS</span>
						<span>LAMBDAS</span>
						<span>STREAMS</span>
						<span>EXCEPTIONS</span>
					</div>
				</div>
			</div>
			<div className="flex items-center gap-6 text-[18px] tracking-[0.2em] text-white/40">
				<span className="flex-1 border-t border-white/20" />
				<span>FOLLOWING THE BOOK MODERN JAVA</span>
				<span className="flex-1 border-t border-white/20" />
			</div>
		</OGFrame>
	)
}
