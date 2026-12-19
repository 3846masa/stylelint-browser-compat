/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 68',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          line-break: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.line-break',
        '"line-break" property',
        'Firefox 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-break',
      ),
    },
    {
      code: stripIndent`
        #id {
          line-break: auto;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.line-break.auto',
        '"auto" value specified as line-break',
        'Firefox 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-break',
      ),
    },
  ],
});
