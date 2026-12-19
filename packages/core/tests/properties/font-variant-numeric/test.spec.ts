/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-numeric: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.font-variant-numeric',
        '"font-variant-numeric" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-variant-numeric: normal;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.font-variant-numeric.normal',
        '"normal" value specified as font-variant-numeric',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric',
      ),
    },
  ],
});
