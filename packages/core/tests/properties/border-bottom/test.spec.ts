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
          border-bottom: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.border-bottom',
        '"border-bottom" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-bottom: medium dashed green;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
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
          border-bottom: medium dashed green;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.border-bottom.medium',
        '"medium" value specified as border-bottom',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-bottom: medium dashed green;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 31,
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
          border-bottom: medium dashed green;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.border-bottom.dashed',
        '"dashed" value specified as border-bottom',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom',
      ),
    },
  ],
});
