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
        features: ['properties.font-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-style: oblique;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.font-style.oblique',
        '"oblique" value specified as font-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-style',
      ),
    },
  ],
});
