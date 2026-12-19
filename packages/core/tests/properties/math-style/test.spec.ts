/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          math-style: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.math-style',
        '"math-style" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          math-style: normal;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.math-style.normal',
        '"normal" value specified as math-style',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-style',
      ),
    },
  ],
});
