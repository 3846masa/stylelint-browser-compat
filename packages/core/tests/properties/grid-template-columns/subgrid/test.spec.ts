import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 116' }],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-columns: subgrid;
        }
      `,
      column: 26,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-columns.subgrid',
        '"subgrid" value specified as grid-template-columns',
        'Chrome 116',
        'https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid',
      ),
    },
  ],
});
