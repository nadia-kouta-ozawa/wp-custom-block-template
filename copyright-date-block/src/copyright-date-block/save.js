import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {

	const { fallbackCurrentYear, showStartingYear, startingYear } = attributes;
	// const currentYear = new Date().getFullYear().toString(); // 廃止

	// 入力値チェック。値がまだない場合はnullを返す
	if ( ! fallbackCurrentYear ) {
			return null;
	}

	let displayDate;

	if ( showStartingYear && startingYear ) {
			displayDate = startingYear + '–' + fallbackCurrentYear;
	} else {
			displayDate = fallbackCurrentYear;
	}

	return (
			<p { ...useBlockProps.save() }>(c) { displayDate }(save)</p>
	);
}