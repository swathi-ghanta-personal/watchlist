const APOSTROPHE = '\u2019';
const LEFT_DOUBLE = '\u201c';
const RIGHT_DOUBLE = '\u201d';

/** Straight ASCII apostrophe → typographic apostrophe; paired straight double quotes → “ ”. */
export function toSmartTypography(text: string): string {
	const withApostrophe = text.replace(/'/g, APOSTROPHE);
	let depth = 0;
	return withApostrophe.replace(/"/g, () => {
		depth += 1;
		return depth % 2 === 1 ? LEFT_DOUBLE : RIGHT_DOUBLE;
	});
}
