import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.border-image-repeat'] }, browserslist: 'chrome 14' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image-repeat: stretch(1px);
        }
      `,
      column: 24,
      endColumn: 36,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.border-image-repeat.stretch',
        '"stretch()" function specified as border-image-repeat',
        'Chrome 14',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat',
      ),
    },
  ],
});
