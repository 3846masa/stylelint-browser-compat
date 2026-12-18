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
          grid-template-rows: subgrid;
        }
      `,
      column: 23,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-rows.subgrid',
        '"subgrid" value specified as grid-template-rows',
        'Chrome 116',
        'https://developer.mozilla.org/docs/Web/CSS/Guides/Grid_layout/Subgrid',
      ),
    },
  ],
});
