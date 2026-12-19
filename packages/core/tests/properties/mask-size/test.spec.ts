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
          mask-size: cover;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.mask-size',
        '"mask-size" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-size',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-size: cover;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.mask-size.cover',
        '"cover" value specified as mask-size',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-size',
      ),
    },
  ],
});
