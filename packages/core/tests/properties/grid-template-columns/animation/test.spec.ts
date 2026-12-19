import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 106' }],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-columns: animation;
        }
      `,
      column: 26,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-columns.animation',
        '"animation" value specified as grid-template-columns',
        'Chrome 106',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns',
      ),
    },
  ],
});
