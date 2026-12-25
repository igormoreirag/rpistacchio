<?php

declare(strict_types=1);

namespace Drupal\rpistacchio\Hook;

use Drupal\block_content\BlockContentInterface;
use Drupal\Core\Hook\Attribute\Hook;

/**
 * Theme hooks for the "cards" block type.
 */
class CardsBlockHooks {

  /**
   * Implements hook_theme_suggestions_block_alter().
   *
   * Adds block__cards__card_layout_[layout] for cards blocks.
   */
  #[Hook('theme_suggestions_block_alter')]
  public function blockSuggestions(array &$suggestions, array $variables): void {
    $base_plugin_id = $variables['elements']['#base_plugin_id'] ?? '';
    if (!in_array($base_plugin_id, ['inline_block', 'block_content'], TRUE)) {
      return;
    }

    $block = $variables['elements']['content']['#block_content'] ?? NULL;
    if (!$block instanceof BlockContentInterface || $block->bundle() !== 'cards' || !$block->hasField('field_card_layout')) {
      return;
    }

    $layout = (string) $block->get('field_card_layout')->value;
    if ($layout === '') {
      return;
    }

    $suggestions[] = 'block__cards__card_layout_' . preg_replace('/[^a-z0-9_]+/', '_', mb_strtolower($layout));
  }

}
