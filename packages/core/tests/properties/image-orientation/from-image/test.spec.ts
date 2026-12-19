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
          image-orientation: from-image(1px);
        }
      `,
      column: 22,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.image-orientation.from-image',
        '"from-image()" function specified as image-orientation',
        'Chrome 80',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-orientation',
      ),
    },
  ],
});
