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
          font-variant-east-asian: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.font-variant-east-asian',
        '"font-variant-east-asian" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-east-asian',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-variant-east-asian: normal;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.font-variant-east-asian.normal',
        '"normal" value specified as font-variant-east-asian',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-east-asian',
      ),
    },
  ],
});
