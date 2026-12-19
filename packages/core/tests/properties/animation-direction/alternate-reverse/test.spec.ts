/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 18',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-direction: alternate-reverse;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 41,
      message: messages.rejected(
        'properties.animation-direction.alternate-reverse',
        '"alternate-reverse" value specified as animation-direction',
        'Chrome 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-direction',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation: 3s ease-in 1s infinite alternate-reverse;
        }
      `,
      line: 2,
      column: 37,
      endLine: 2,
      endColumn: 54,
      message: messages.rejected(
        'properties.animation-direction.alternate-reverse',
        '"alternate-reverse" value specified as animation-direction',
        'Chrome 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-direction',
      ),
    },
  ],
});
