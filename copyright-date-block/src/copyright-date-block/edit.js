/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useEffect } from 'react';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl } from '@wordpress/components';


/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const { fallbackCurrentYear, showStartingYear, startingYear } = attributes;

  // 現在年の取得
		const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const hours = now.getHours();
  const minutes10 = Math.floor(now.getMinutes() / 10) * 10; // 10分単位に切り捨て
  const minutes2digit = ("10" + minutes10).slice(-2); // 2桁にする
  const datetime = year + '-' + month + '-' + day + ' ' + hours + ':' + minutes2digit;
  const currentYear = datetime;
  // const currentYear = new Date().getFullYear().toString();

  // fallbackCurrentYear に現在年を設定する
  useEffect( () => {
    if ( currentYear !== fallbackCurrentYear ) {
      setAttributes( { fallbackCurrentYear: currentYear } );
    }
  }, [ currentYear, fallbackCurrentYear, setAttributes ] );

  let displayDate;

  // 開始年の追加
  if (showStartingYear && startingYear) {
    displayDate = startingYear + '–' + currentYear;
  } else {
    displayDate = currentYear;
  }

	return (
			<>
					<InspectorControls>
							<PanelBody title={__('Settings', 'copyright-date-block')}>

									<ToggleControl
											checked={!!showStartingYear}
											label={__('Show starting year','copyright-date-block')}
											onChange={() =>
													setAttributes({
															showStartingYear: !showStartingYear,
													})
											}
									/>

									{showStartingYear && (
											<TextControl
													__nextHasNoMarginBottom
													__next40pxDefaultSize
													label={__('Starting year','copyright-date-block')}
													value={startingYear || ''}
													onChange={(value) =>
															setAttributes({ startingYear: value })
													}
											/>
									)}
							</PanelBody>
					</InspectorControls>

					<p { ...useBlockProps() }>(c) { displayDate }</p>
			</>
	);
}
