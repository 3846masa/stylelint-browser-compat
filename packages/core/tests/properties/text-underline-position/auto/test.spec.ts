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
        features: ['properties.text-underline-position'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-underline-position: auto;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.text-underline-position.auto',
        '"auto" value specified as text-underline-position',
        'Edge 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position',
      ),
    },
  ],
});
