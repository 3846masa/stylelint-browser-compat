import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-duration: auto;
        }
      `,
      column: 23,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-duration.auto',
        '"auto" value specified as animation-duration',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-duration',
      ),
    },
  ],
});
