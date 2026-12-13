import styles from "./Preview.module.css";

export function RoundbitFrameXlExample() {
	return (
		<a
			className={`${styles.xl} ${styles.border} flex w-full max-w-sm items-center justify-between bg-[#ac96ff] px-8 py-7 text-xl font-bold text-[#21193b] [--roundbit-color:#6345c0] hover:bg-[#c1afff] focus-visible:[--roundbit-color:#161226]`}
			href="https://roundbit.sabraman.art"
		>
			Roundbit.css <span aria-hidden="true">↗</span>
		</a>
	);
}
