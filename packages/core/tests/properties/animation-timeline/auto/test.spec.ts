/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.animation-timeline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-timeline: auto;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.animation-timeline.auto',
        '"auto" value specified as animation-timeline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline',
      ),
    },
  ],
});
