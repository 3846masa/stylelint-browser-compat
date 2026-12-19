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
          mask-type: luminance;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.mask-type',
        '"mask-type" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-type',
      ),
    },
    {
      code: stripIndent`
        #id {
          mask-type: luminance;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.mask-type.luminance',
        '"luminance" value specified as mask-type',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-type',
      ),
    },
  ],
});
