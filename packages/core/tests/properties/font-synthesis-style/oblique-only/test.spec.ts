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
        features: ['properties.font-synthesis-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis-style: oblique-only;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.font-synthesis-style.oblique-only',
        '"oblique-only" value specified as font-synthesis-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-style',
      ),
    },
  ],
});
