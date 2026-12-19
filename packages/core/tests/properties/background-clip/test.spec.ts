/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-clip: border-box;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.background-clip',
        '"background-clip" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-clip: border-box;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.background-clip.border-box',
        '"border-box" value specified as background-clip',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip',
      ),
    },
  ],
});
