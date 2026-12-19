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
        features: ['properties.shape-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-rendering: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.shape-rendering.auto',
        '"auto" value specified as shape-rendering',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-rendering',
      ),
    },
  ],
});
