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
        features: ['properties.color-rendering'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          color-rendering: optimizeQuality;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.color-rendering.optimizeQuality',
        '"optimizeQuality" value specified as color-rendering',
        'IE 8',
        '',
      ),
    },
  ],
});
