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
        features: ['properties.text-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-rendering: optimizeLegibility;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.text-rendering.optimizeLegibility',
        '"optimizeLegibility" value specified as text-rendering',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-rendering',
      ),
    },
  ],
});
