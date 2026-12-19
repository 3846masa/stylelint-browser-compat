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
          animation-iteration-count: infinite;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.animation-iteration-count',
        '"animation-iteration-count" property',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-iteration-count',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-iteration-count: infinite;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.animation-iteration-count.infinite',
        '"infinite" value specified as animation-iteration-count',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-iteration-count',
      ),
    },
  ],
});
