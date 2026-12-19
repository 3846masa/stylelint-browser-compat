import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overflow-anchor'] }, browserslist: 'chrome 55' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-anchor: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow-anchor.auto',
        '"auto()" function specified as overflow-anchor',
        'Chrome 55',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-anchor',
      ),
    },
  ],
});
