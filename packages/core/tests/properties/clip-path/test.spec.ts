/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 22' }],
  reject: [
    {
      code: stripIndent`
        #id {
          clip-path: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.clip-path',
        '"clip-path" property',
        'Chrome 22',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
    {
      code: stripIndent`
        #id {
          clip-path: none;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.clip-path.none',
        '"none" value specified as clip-path',
        'Chrome 22',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
  ],
});
