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
          mask-composite: add;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.mask-composite',
        '"mask-composite" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-composite',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-composite: add;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.mask-composite.add',
        '"add" value specified as mask-composite',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-composite',
      ),
    },
  ],
});
