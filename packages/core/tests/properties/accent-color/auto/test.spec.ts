import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.accent-color'] }, browserslist: 'chrome 92' }],
  reject: [
    {
      code: stripIndent`
        #id {
          accent-color: auto(1px);
        }
      `,
      column: 17,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.accent-color.auto',
        '"auto()" function specified as accent-color',
        'Chrome 92',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color',
      ),
    },
  ],
});
