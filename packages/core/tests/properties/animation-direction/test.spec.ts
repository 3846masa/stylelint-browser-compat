/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 9' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-direction: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.animation-direction',
        '"animation-direction" property',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-direction',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-direction: normal;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.animation-direction.normal',
        '"normal" value specified as animation-direction',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-direction',
      ),
    },
  ],
});
