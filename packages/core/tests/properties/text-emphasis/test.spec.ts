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
          text-emphasis: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.text-emphasis',
        '"text-emphasis" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-emphasis: none;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.text-emphasis.none',
        '"none" value specified as text-emphasis',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis',
      ),
    },
  ],
});
