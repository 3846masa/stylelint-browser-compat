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
          text-emphasis-style: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.text-emphasis-style',
        '"text-emphasis-style" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-emphasis-style: none;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-emphasis-style.none',
        '"none" value specified as text-emphasis-style',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-style',
      ),
    },
  ],
});
