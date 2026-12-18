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
          border-block-start: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.border-block-start',
        '"border-block-start" property',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block-start: medium dashed green;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-block-start.medium',
        '"medium" value specified as border-block-start',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block-start: medium dashed green;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.border-block-start.dashed',
        '"dashed" value specified as border-block-start',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start',
      ),
    },
  ],
});
