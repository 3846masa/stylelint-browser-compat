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
        features: ['properties.font-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-width: extra-expanded;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.font-width.extra-expanded',
        '"extra-expanded" value specified as font-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-width',
      ),
    },
  ],
});
