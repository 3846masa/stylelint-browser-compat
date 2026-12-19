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
          border-inline-end: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.border-inline-end',
        '"border-inline-end" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-end: medium dashed green;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-inline-end.medium',
        '"medium" value specified as border-inline-end',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-end: medium dashed green;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.border-inline-end.dashed',
        '"dashed" value specified as border-inline-end',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end',
      ),
    },
  ],
});
