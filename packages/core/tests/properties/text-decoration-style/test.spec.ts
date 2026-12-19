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
          text-decoration-style: solid;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.text-decoration-style',
        '"text-decoration-style" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-decoration-style: solid;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.text-decoration-style.solid',
        '"solid" value specified as text-decoration-style',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style',
      ),
    },
  ],
});
