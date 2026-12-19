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
        features: ['properties.grid-area'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-area: auto;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.grid-area.auto',
        '"auto" value specified as grid-area',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-area',
      ),
    },
  ],
});
