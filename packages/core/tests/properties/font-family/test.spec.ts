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
          font-family: "Gill Sans Extrabold", sans-serif;
        }
      `,
      line: 2,
      column: 39,
      endLine: 2,
      endColumn: 49,
      message: messages.rejected(
        'properties.font-family.sans-serif',
        '"sans-serif" value specified as font-family',
        'Opera 9, Opera Android 10, IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family',
      ),
    },
  ],
});
