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
          border-block-start-width: medium;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.border-block-start-width',
        '"border-block-start-width" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block-start-width: medium;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.border-block-start-width.medium',
        '"medium" value specified as border-block-start-width',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-width',
      ),
    },
  ],
});
