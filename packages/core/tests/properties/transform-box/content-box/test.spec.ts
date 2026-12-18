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
          transform-box: content-box;
        }
      `,
      column: 18,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transform-box.content-box',
        '"content-box" value specified as transform-box',
        'Chrome 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-box',
      ),
    },
  ],
});
