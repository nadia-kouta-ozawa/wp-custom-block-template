<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>
<?php
// 現在の年を取得
$timezone = wp_timezone();
$now = new DateTime('now', $timezone);
$minutes = (int)$now->format('i');
$rounded_minutes = floor($minutes / 10) * 10; // 10分単位に切り捨て
$rounded_minutes_2digit = sprintf('%02d', $rounded_minutes); // 2桁にフォーマット
$current_year = $now->format('Y-n-j G:') . $rounded_minutes_2digit;
// $current_year = date( "Y" );

// 保存された年を安全に取得し現在年と比較
if ( isset( $attributes['fallbackCurrentYear'] ) && $attributes['fallbackCurrentYear'] === $current_year ) {
  // 年に差異は無いので保存ページをそのまま表示
  $block_content = $content;

} else {
  // 開始年を含めるか判断して文字列を作成
  if ( ! empty( $attributes['startingYear'] ) && ! empty( $attributes['showStartingYear'] ) ) {
    $display_date = $attributes['startingYear'] . '-' . $current_year;
  } else {
    $display_date = $current_year;
  }
  
  $display_date .= '(render)';

  $block_content = '<p ' . get_block_wrapper_attributes() . '>(c) ' . esc_html( $display_date ) . '</p>';
}

echo wp_kses_post( $block_content );