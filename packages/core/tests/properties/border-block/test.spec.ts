/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 86',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.border-block',
        '"border-block" property',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block: medium dashed green;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.border-block.medium',
        '"medium" value specified as border-block',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-block: medium dashed green;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.border-block.dashed',
        '"dashed" value specified as border-block',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block',
      ),
    },
  ],
});
