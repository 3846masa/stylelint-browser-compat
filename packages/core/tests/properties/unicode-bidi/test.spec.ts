/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'opera 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          unicode-bidi: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.unicode-bidi',
        '"unicode-bidi" property',
        'Opera 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi',
      ),
    },
    {
      code: stripIndent`
        #id {
          unicode-bidi: normal;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.unicode-bidi.normal',
        '"normal" value specified as unicode-bidi',
        'Opera 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi',
      ),
    },
  ],
});
