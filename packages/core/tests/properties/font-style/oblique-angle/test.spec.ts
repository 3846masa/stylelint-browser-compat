import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 61' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-style: oblique-angle;
        }
      `,
      column: 15,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-style.oblique-angle',
        '"oblique-angle" value specified as font-style',
        'Chrome 61',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-style',
      ),
    },
  ],
});
