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
          text-decoration-skip: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.text-decoration-skip',
        '"text-decoration-skip" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-decoration-skip: none;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.text-decoration-skip.none',
        '"none" value specified as text-decoration-skip',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip',
      ),
    },
  ],
});
