export default function OccasionCard() {
	return (
		<div>
			{/* Image Placeholder */}
			<div className="w-full h-70 md:h-85 bg-gray-200 rounded-xl mb-4"></div>

			{/* Info Row */}
			<div className="flex items-center gap-3 text-gray text-xs mb-3">
				<span className="flex items-center gap-1">
					<span>⏱</span>
					مساء الخميس 20 ربيع الثاني 1447هـ
				</span>

				<span className="flex items-center gap-1">
					<span>👁</span>
					12
				</span>
			</div>

			{/* Title */}
			<h3 className="font-bold text-lg mb-2">زواج محمد بن عبدالله بن راشد !</h3>

			{/* Description */}
			<p className="text-sm font-medium">
				نسأل الله أن يبارك لهما ويجمع بينهما في خير..
			</p>
		</div>
	);
}
