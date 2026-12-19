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
          text-decoration-thickness: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-decoration-thickness',
        '"text-decoration-thickness" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-decoration-thickness: auto;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.text-decoration-thickness.auto',
        '"auto" value specified as text-decoration-thickness',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness',
      ),
    },
  ],
});
