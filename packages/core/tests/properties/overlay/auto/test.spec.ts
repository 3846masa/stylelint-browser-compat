import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overlay'] }, browserslist: 'chrome 116' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overlay: auto(1px);
        }
      `,
      column: 12,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overlay.auto',
        '"auto()" function specified as overlay',
        'Chrome 116',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overlay',
      ),
    },
  ],
});
