import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-decoration-thickness'] }, browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-thickness: auto(1px);
        }
      `,
      column: 30,
      endColumn: 39,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-thickness.auto',
        '"auto()" function specified as text-decoration-thickness',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness',
      ),
    },
  ],
});
