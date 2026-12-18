/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 86',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-width: medium;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.border-block-width',
        '"border-block-width" property',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block-width: medium;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-block-width.medium',
        '"medium" value specified as border-block-width',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-width',
      ),
    },
  ],
});
