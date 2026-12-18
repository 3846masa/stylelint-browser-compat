/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-play-state: paused;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.animation-play-state',
        '"animation-play-state" property',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-play-state',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-play-state: paused;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.animation-play-state.paused',
        '"paused" value specified as animation-play-state',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-play-state',
      ),
    },
  ],
});
