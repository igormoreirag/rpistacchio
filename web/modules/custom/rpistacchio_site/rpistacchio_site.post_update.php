<?php

/**
 * @file
 * Post-update hooks for the R Pistacchio site module.
 */

/**
 * Makes Italian the default translation of the legacy Canvas home page.
 */
function rpistacchio_site_post_update_make_italian_default_translation(): string {
  return _rpistacchio_site_make_italian_default_translation();
}
