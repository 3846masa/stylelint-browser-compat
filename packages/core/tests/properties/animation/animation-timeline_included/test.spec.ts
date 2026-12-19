/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.animation'] }, browserslist: 'ie 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation: 1s scroll();
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.animation.animation-timeline_included',
        'animation-timeline included in the animation shorthand',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation',
      ),
    },
  ],
});
