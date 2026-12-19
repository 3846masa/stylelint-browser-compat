import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.image-rendering'] }, browserslist: 'chrome 12' }],
  reject: [
    {
      code: stripIndent`
        #id {
          image-rendering: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.image-rendering.auto',
        '"auto()" function specified as image-rendering',
        'Chrome 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
      ),
    },
  ],
});
