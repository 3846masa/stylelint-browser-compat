import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  accept: [
    {
      code: stripIndent`
        #id {
          color: Canvas;
        }
      `,
    },
  ],
  config: [true, { browserslist: 'chrome 100' }],
});
