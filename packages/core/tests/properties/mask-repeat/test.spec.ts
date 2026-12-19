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
          mask-repeat: repeat-x;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.mask-repeat',
        '"mask-repeat" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-repeat: repeat-x;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.mask-repeat.repeat-x',
        '"repeat-x" value specified as mask-repeat',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-repeat',
      ),
    },
  ],
});
