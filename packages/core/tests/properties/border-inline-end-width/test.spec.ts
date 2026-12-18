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
          border-inline-end-width: medium;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.border-inline-end-width',
        '"border-inline-end-width" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-end-width: medium;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.border-inline-end-width.medium',
        '"medium" value specified as border-inline-end-width',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width',
      ),
    },
  ],
});
