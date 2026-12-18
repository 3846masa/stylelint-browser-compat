import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.inset-inline'] }, browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-inline: auto(1px);
        }
      `,
      column: 17,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.inset-inline.auto',
        '"auto()" function specified as inset-inline',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline',
      ),
    },
  ],
});
