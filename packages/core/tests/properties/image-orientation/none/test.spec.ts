import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.image-orientation'] }, browserslist: 'chrome 80' }],
  reject: [
    {
      code: stripIndent`
        #id {
          image-orientation: none(1px);
        }
      `,
      column: 22,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.image-orientation.none',
        '"none()" function specified as image-orientation',
        'Chrome 80',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-orientation',
      ),
    },
  ],
});
