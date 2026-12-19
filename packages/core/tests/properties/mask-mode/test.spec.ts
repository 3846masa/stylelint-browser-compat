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
          mask-mode: alpha;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.mask-mode',
        '"mask-mode" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-mode',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-mode: alpha;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.mask-mode.alpha',
        '"alpha" value specified as mask-mode',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-mode',
      ),
    },
  ],
});
