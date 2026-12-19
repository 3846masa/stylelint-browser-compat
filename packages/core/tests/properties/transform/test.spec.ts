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
          transform: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.transform',
        '"transform" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform',
      ),
    },
    {
      code: stripIndent`
        #id {
          transform: none;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.transform.none',
        '"none" value specified as transform',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform',
      ),
    },
  ],
});
