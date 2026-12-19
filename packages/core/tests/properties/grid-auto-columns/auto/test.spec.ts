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
        features: ['properties.grid-auto-columns'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-auto-columns: auto;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.grid-auto-columns.auto',
        '"auto" value specified as grid-auto-columns',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-columns',
      ),
    },
  ],
});
