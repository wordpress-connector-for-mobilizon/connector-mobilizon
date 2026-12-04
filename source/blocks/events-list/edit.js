import { InspectorControls, useBlockProps } from '@wordpress/block-editor'
// eslint-disable-next-line @wordpress/no-unsafe-wp-apis
import {
  __experimentalNumberControl as NumberControl,
  PanelBody,
  TextControl,
} from '@wordpress/components'
import { __ } from '@wordpress/i18n'
import { ServerSideRender } from '@wordpress/server-side-render'

export default function Edit({ attributes, setAttributes }) {
  const blockProps = useBlockProps()

  function updateEventsCount(value) {
    let newValue = Number(value)
    if (newValue < 1) {
      newValue = 1
    }
    setAttributes({ eventsCount: newValue })
  }

  function updateGroupUsername(value) {
    setAttributes({ groupName: value })
  }

  return (
    <>
      <InspectorControls>
        <PanelBody title={__('Events List Settings', 'connector-mobilizon')}>
          <NumberControl
            label={__('Number of events to show', 'connector-mobilizon')}
            min={1}
            value={attributes.eventsCount}
            onChange={updateEventsCount}
          />
          <TextControl
            label={__('Group username (optional)', 'connector-mobilizon')}
            help={__(
              'Use comma-separated usernames for multiple groups.',
              'connector-mobilizon',
            )}
            value={attributes.groupName}
            onChange={updateGroupUsername}
          />
        </PanelBody>
      </InspectorControls>
      <div {...blockProps}>
        <ServerSideRender
          block="connector-mobilizon/events-list"
          attributes={attributes}
        />
      </div>
    </>
  )
}
