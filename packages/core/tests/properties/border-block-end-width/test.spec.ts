/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 68',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-end-width: medium;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.border-block-end-width',
        '"border-block-end-width" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block-end-width: medium;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.border-block-end-width.medium',
        '"medium" value specified as border-block-end-width',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-width',
      ),
    },
  ],
});
