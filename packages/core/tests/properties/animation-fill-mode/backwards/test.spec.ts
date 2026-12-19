import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-fill-mode'] }, browserslist: 'firefox 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-fill-mode: backwards(1px);
        }
      `,
      column: 24,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-fill-mode.backwards',
        '"backwards()" function specified as animation-fill-mode',
        'Firefox 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-fill-mode',
      ),
    },
  ],
});
