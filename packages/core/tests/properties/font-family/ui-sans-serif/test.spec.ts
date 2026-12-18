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
        features: ['properties.font-family'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-family: ui-sans-serif;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.font-family.ui-sans-serif',
        '"ui-sans-serif" value specified as font-family',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family',
      ),
    },
  ],
});
