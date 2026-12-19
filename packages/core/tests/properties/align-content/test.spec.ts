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
          align-content: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.align-content',
        '"align-content" property',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
      ),
    },
    {
      code: stripIndent`
        #id {
          align-content: normal;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.align-content.normal',
        '"normal" value specified as align-content',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
      ),
    },
  ],
});
