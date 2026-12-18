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
          border-inline: medium dashed green;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.border-inline',
        '"border-inline" property',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline: medium dashed green;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.border-inline.medium',
        '"medium" value specified as border-inline',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-inline: medium dashed green;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.border-inline.dashed',
        '"dashed" value specified as border-inline',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline',
      ),
    },
  ],
});
