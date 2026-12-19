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
          border-top: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.border-top',
        '"border-top" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-top: medium dashed green;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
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
          border-top: medium dashed green;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.border-top.medium',
        '"medium" value specified as border-top',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-top: medium dashed green;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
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
          border-top: medium dashed green;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-top.dashed',
        '"dashed" value specified as border-top',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top',
      ),
    },
  ],
});
