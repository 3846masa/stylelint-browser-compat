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
          mask-border-width: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.mask-border-width',
        '"mask-border-width" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-border-width: auto;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.mask-border-width.auto',
        '"auto" value specified as mask-border-width',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-width',
      ),
    },
  ],
});
