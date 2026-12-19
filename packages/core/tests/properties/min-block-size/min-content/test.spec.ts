import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.min-block-size'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          min-block-size: min-content(1px);
        }
      `,
      column: 19,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-block-size.min-content',
        '"min-content()" function specified as min-block-size',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-block-size',
      ),
    },
  ],
});
