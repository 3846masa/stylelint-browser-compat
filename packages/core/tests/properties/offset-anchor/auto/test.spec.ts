import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.offset-anchor'] }, browserslist: 'chrome 115' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-anchor: auto(1px);
        }
      `,
      column: 18,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.offset-anchor.auto',
        '"auto()" function specified as offset-anchor',
        'Chrome 115',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-anchor',
      ),
    },
  ],
});
