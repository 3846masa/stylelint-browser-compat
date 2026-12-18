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
        features: ['properties.font-synthesis'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis: none;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.font-synthesis.none',
        '"none" value specified as font-synthesis',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis',
      ),
    },
  ],
});
