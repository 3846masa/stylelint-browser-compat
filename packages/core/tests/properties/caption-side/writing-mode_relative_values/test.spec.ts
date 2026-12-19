/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties', 'properties.caption-side'],
      },
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          writing-mode: vertical-rl;
          caption-side: top;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 20,
      message: messages.rejected(
        'properties.caption-side.writing-mode_relative_values',
        'writing-mode relative value for caption-side',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side',
      ),
    },
  ],
});
