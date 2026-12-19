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
          background-origin: border-box;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.background-origin',
        '"background-origin" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-origin: border-box;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-origin.border-box',
        '"border-box" value specified as background-origin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin',
      ),
    },
  ],
});
