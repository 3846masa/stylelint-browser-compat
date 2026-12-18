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
          font-language-override: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.font-language-override',
        '"font-language-override" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-language-override',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-language-override: normal;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.font-language-override.normal',
        '"normal" value specified as font-language-override',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-language-override',
      ),
    },
  ],
});
