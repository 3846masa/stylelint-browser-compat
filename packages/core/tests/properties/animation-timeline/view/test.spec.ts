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
          animation-timeline: view(1px);
        }
      `,
      column: 23,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-timeline.view',
        '"view()" function specified as animation-timeline',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline/view',
      ),
    },
  ],
});
