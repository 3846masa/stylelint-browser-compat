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
        features: ['properties.mask-border'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-border: stretch;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.mask-border.stretch',
        '"stretch" value specified as mask-border',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-border',
      ),
    },
  ],
});
