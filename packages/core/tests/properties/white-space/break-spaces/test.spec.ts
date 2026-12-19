import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 75' }],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space: break-spaces;
        }
      `,
      column: 16,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.white-space.break-spaces',
        '"break-spaces" value specified as white-space',
        'Chrome 75',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
