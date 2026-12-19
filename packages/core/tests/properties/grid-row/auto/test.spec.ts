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
        features: ['properties.grid-row'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-row: auto;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.grid-row.auto',
        '"auto" value specified as grid-row',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row',
      ),
    },
  ],
});
