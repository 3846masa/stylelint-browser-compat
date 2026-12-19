import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.user-select'] }, browserslist: 'ie 9' }],
  reject: [
    {
      code: stripIndent`
        #id {
          user-select: auto(1px);
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.user-select.auto',
        '"auto()" function specified as user-select',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select',
      ),
    },
  ],
});
