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
          border-right: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.border-right',
        '"border-right" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-right: medium dashed green;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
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
          border-right: medium dashed green;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.border-right.medium',
        '"medium" value specified as border-right',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-right: medium dashed green;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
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
          border-right: medium dashed green;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.border-right.dashed',
        '"dashed" value specified as border-right',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right',
      ),
    },
  ],
});
