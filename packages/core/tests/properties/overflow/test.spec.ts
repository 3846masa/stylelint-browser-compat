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
          overflow: visible;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 11,
      message: messages.rejected(
        'properties.overflow',
        '"overflow" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow: visible;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.overflow.visible',
        '"visible" value specified as overflow',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
    {
      code: stripIndent`
        #id {
          overflow: visible;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'types.overflow',
        'overflow value',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
  ],
});
