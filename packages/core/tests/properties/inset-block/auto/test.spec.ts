import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.inset-block'] }, browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-block: auto(1px);
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.inset-block.auto',
        '"auto()" function specified as inset-block',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block',
      ),
    },
  ],
});
