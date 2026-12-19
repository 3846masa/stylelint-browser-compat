/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'op_mob 12' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-left: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.border-left',
        '"border-left" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-left: medium dashed green;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'types.line-width',
        '"medium" value',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/line-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-left: medium dashed green;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.border-left.medium',
        '"medium" value specified as border-left',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-left: medium dashed green;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'types.line-style',
        '"dashed" value',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/line-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-left: medium dashed green;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-left.dashed',
        '"dashed" value specified as border-left',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left',
      ),
    },
  ],
});
