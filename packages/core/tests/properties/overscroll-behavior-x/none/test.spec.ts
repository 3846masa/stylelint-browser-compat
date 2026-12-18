import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'edge 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-x: none;
        }
      `,
      column: 26,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.overscroll-behavior-x.none',
        '"none" value specified as overscroll-behavior-x',
        'Edge 18',
        'The <code>none</code> value incorrectly behaves as <code>contain</code> (allowing for the elastic bounce effect).',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x',
      ),
    },
  ],
});
