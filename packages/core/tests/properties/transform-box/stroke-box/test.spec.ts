import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 117' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transform-box: stroke-box;
        }
      `,
      column: 18,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transform-box.stroke-box',
        '"stroke-box" value specified as transform-box',
        'Chrome 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-box',
      ),
    },
  ],
});
