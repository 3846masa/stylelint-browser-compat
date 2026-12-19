import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.grid-template-rows'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-rows: minmax(1px);
        }
      `,
      column: 23,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-rows.minmax',
        '"minmax()" function specified as grid-template-rows',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/minmax',
      ),
    },
  ],
});
