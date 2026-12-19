import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-wrap-mode'] }, browserslist: 'chrome 129' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap-mode: wrap(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap-mode.wrap',
        '"wrap()" function specified as text-wrap-mode',
        'Chrome 129',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-mode',
      ),
    },
  ],
});
