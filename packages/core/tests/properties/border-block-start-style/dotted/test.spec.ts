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
        features: ['properties.border-block-start-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-start-style: dotted;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.border-block-start-style.dotted',
        '"dotted" value specified as border-block-start-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-style',
      ),
    },
  ],
});
