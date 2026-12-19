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
        features: ['properties.fill'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          fill: none;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.fill.none',
        '"none" value specified as fill',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill',
      ),
    },
  ],
});
