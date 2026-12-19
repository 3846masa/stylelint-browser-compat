/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 20' }],
  reject: [
    {
      code: stripIndent`
        #id {
          align-items: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.align-items',
        '"align-items" property',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items',
      ),
    },
    {
      code: stripIndent`
        #id {
          align-items: normal;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.align-items.normal',
        '"normal" value specified as align-items',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items',
      ),
    },
  ],
});
