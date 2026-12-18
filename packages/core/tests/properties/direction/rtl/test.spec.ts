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
          direction: rtl(1px);
        }
      `,
      column: 14,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.direction.rtl',
        '"rtl()" function specified as direction',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/direction',
      ),
    },
  ],
});
