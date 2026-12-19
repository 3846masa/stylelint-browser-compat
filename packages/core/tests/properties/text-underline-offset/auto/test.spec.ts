import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-underline-offset'] }, browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-underline-offset: auto(1px);
        }
      `,
      column: 26,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-underline-offset.auto',
        '"auto()" function specified as text-underline-offset',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset',
      ),
    },
  ],
});
