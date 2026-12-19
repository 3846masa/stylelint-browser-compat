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
        features: ['properties', 'properties.image-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { image-rendering: optimizeQuality; }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 39,
      message: messages.rejected(
        'properties.image-rendering.optimizeQuality',
        '"optimizeQuality" value specified as image-rendering',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
        '',
      ),
    },
  ],
});
