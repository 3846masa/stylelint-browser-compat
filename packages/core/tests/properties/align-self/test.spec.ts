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
          align-self: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.align-self',
        '"align-self" property',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self',
      ),
    },
    {
      code: stripIndent`
        #id {
          align-self: normal;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.align-self.normal',
        '"normal" value specified as align-self',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self',
      ),
    },
  ],
});
