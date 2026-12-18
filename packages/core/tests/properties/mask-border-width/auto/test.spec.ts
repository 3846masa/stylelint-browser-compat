/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.mask-border-width'],
      },
      browserslist: 'ie 8',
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
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.mask-border-width.auto',
        '"auto" value specified as mask-border-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border-width',
      ),
    },
  ],
});
