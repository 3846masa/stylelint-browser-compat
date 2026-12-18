/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-timeline: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.animation-timeline',
        '"animation-timeline" property',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-timeline: none;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.animation-timeline.none',
        '"none" value specified as animation-timeline',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timeline',
      ),
    },
  ],
});
