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
          border-style: dashed;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.border-style',
        '"border-style" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-style: dashed;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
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
          border-style: dashed;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.border-style.dashed',
        '"dashed" value specified as border-style',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style',
      ),
    },
  ],
});
