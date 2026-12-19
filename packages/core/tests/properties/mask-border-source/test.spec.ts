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
          mask-border-source: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.mask-border-source',
        '"mask-border-source" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-source',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-border-source: none;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.mask-border-source.none',
        '"none" value specified as mask-border-source',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-source',
      ),
    },
  ],
});
