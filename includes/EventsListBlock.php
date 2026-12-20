<?php
namespace MobilizonConnector;

// Exit if this file is called directly.
if (!defined('ABSPATH')) {
  exit;
}

class EventsListBlock {

  public static function initAndReturnScriptName() {
    register_block_type(dirname( __DIR__ ) . '/build/blocks/events-list/block.json', [
      'render_callback' => 'MobilizonConnector\EventsListBlock::render',
    ]);
  }

  public static function render($block_attributes, $content) {
    $url = Settings::getUrl();
    $eventsCount = $block_attributes['eventsCount'];
    $groupUsername = isset($block_attributes['groupName']) ? $block_attributes['groupName'] : '';
    $classNamePrefix = NAME;

    ob_start();
    try {
      if ($groupUsername) {
        $groupUsernames = GroupNameHelper::extractAndTrimNames($groupUsername);
        $result = GraphQlClient::get_upcoming_events_and_group_names($url, (int) $eventsCount, $groupUsernames);
        $events = $result['events'];
        $groups = GroupNameHelper::convertToGroupsObject($groupUsernames, $url, $result['groups']);
      } else {
        $events = GraphQlClient::get_upcoming_events($url, (int) $eventsCount);
      }

      $dateFormat = SiteSettings::getDateFormat();
      $timeFormat = SiteSettings::getTimeFormat();
      $timeZone = SiteSettings::getTimeZone();

      require dirname(__DIR__) . '/includes/view/events-list.php';
    } catch (GeneralException $e) {
      require dirname(__DIR__) . '/includes/view/events-list-not-loaded.php';
    } catch (GroupNotFoundException $e) {
      require dirname(__DIR__) . '/includes/view/events-list-group-not-found.php';
    }
    $output = ob_get_clean();
    $wrapper_attributes = get_block_wrapper_attributes();
    return sprintf(
      '<div %1$s>%2$s</div>',
      $wrapper_attributes,
      $output
    );
  }
}
