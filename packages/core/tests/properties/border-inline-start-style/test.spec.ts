/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 68',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-start-style: dashed;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-inline-start-style',
        '"border-inline-start-style" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-start-style: dashed;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.border-inline-start-style.dashed',
        '"dashed" value specified as border-inline-start-style',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start-style',
      ),
    },
  ],
});
