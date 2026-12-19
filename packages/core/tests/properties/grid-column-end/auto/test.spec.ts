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
        features: ['properties.grid-column-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-column-end: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.grid-column-end.auto',
        '"auto" value specified as grid-column-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-column-end',
      ),
    },
  ],
});
