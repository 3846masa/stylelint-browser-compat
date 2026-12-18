/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-repeat: repeat, repeat;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.background-repeat.multiple_backgrounds',
        'Multiple backgrounds',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
  ],
});
