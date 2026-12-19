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
        features: ['properties.animation'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation: alternate-reverse;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.animation.alternate-reverse',
        '"alternate-reverse" value specified as animation',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation',
      ),
    },
  ],
});
