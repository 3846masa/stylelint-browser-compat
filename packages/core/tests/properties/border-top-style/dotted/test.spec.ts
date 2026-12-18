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
        features: ['properties.border-top-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-top-style: dotted;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.border-top-style.dotted',
        '"dotted" value specified as border-top-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-style',
      ),
    },
  ],
});
