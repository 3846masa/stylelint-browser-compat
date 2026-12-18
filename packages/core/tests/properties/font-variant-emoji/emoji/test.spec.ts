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
        features: ['properties.font-variant-emoji'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-emoji: emoji;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.font-variant-emoji.emoji',
        '"emoji" value specified as font-variant-emoji',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-emoji',
      ),
    },
  ],
});
