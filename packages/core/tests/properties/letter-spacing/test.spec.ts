/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: '>= 0%, not android < 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          letter-spacing: normal;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.letter-spacing.normal',
        '"normal" value specified as letter-spacing',
        'Opera 9, Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing',
      ),
    },
  ],
});
