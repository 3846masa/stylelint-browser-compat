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
          text-decoration: underline;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.text-decoration.underline',
        '"underline" value specified as text-decoration',
        'Opera 9, Opera Android 10, IE 5.5, Firefox 2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration',
      ),
    },
  ],
});
