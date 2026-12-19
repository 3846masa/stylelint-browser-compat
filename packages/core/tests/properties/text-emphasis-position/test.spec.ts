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
          text-emphasis-position: over right;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.text-emphasis-position',
        '"text-emphasis-position" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-emphasis-position: over right;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.text-emphasis-position.over',
        '"over" value specified as text-emphasis-position',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-emphasis-position: over right;
        }
      `,
      line: 2,
      column: 32,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.text-emphasis-position.right',
        '"right" value specified as text-emphasis-position',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position',
      ),
    },
  ],
});
