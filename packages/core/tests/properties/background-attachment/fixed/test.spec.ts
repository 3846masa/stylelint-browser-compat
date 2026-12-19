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
          background-attachment: fixed;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.background-attachment.fixed',
        '"fixed" value specified as background-attachment',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-attachment',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: fixed;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.background.fixed',
        '"fixed" value specified as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: fixed;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.background-attachment.fixed',
        '"fixed" value specified as background-attachment',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-attachment',
      ),
    },
  ],
});
