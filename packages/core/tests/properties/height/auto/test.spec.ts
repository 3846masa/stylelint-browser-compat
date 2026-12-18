import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          height: auto(1px);
        }
      `,
      column: 11,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.height.auto',
        '"auto()" function specified as height',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height',
      ),
    },
  ],
});
