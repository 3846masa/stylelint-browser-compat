import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'edge 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-areas: none;
        }
      `,
      column: 24,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-areas.none',
        '"none" value specified as grid-template-areas',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-areas',
      ),
    },
  ],
});
