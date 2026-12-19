import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-decoration-style'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-style: wavy(1px);
        }
      `,
      column: 26,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-style.wavy',
        '"wavy()" function specified as text-decoration-style',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style',
      ),
    },
  ],
});
