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
          justify-content: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.justify-content',
        '"justify-content" property',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content',
      ),
    },
    {
      code: stripIndent`
        #id {
          justify-content: normal;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.justify-content.normal',
        '"normal" value specified as justify-content',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content',
      ),
    },
  ],
});
