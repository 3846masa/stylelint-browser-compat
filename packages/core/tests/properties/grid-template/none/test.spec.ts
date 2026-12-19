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
          grid-template: none;
        }
      `,
      column: 18,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template.none',
        '"none" value specified as grid-template',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template',
      ),
    },
  ],
});
