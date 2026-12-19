/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'op_mob 10',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant: small-caps;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.font-variant',
        '"font-variant" property',
        'Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-variant: small-caps;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.font-variant.small-caps',
        '"small-caps" value specified as font-variant',
        'Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
  ],
});
