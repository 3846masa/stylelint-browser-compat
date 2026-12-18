import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-timeline'] }, browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-timeline: scroll(1px);
        }
      `,
      column: 23,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-timeline.scroll',
        '"scroll()" function specified as animation-timeline',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline/scroll',
      ),
    },
  ],
});
