import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-play-state'] }, browserslist: 'firefox 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-play-state: running(1px);
        }
      `,
      column: 25,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-play-state.running',
        '"running()" function specified as animation-play-state',
        'Firefox 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-play-state',
      ),
    },
  ],
});
