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
          border-inline-start: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.border-inline-start',
        '"border-inline-start" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-start: medium dashed green;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.border-inline-start.medium',
        '"medium" value specified as border-inline-start',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline-start: medium dashed green;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.border-inline-start.dashed',
        '"dashed" value specified as border-inline-start',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start',
      ),
    },
  ],
});
