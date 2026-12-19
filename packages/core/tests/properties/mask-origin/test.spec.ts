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
          mask-origin: content-box;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.mask-origin',
        '"mask-origin" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-origin: content-box;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.mask-origin.content-box',
        '"content-box" value specified as mask-origin',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-origin',
      ),
    },
  ],
});
